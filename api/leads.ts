import { z } from 'zod';

type LeadRequest = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  socket: { remoteAddress?: string };
  body?: unknown;
};
type LeadResponse = {
  setHeader(name: string, value: string): void;
  status(code: number): LeadResponse;
  json(body: unknown): LeadResponse;
};

const schema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  email: z.union([z.literal(''), z.string().email()]).optional(),
  membershipInterest: z.enum(['individual', 'couple', 'coaching', 'visit', 'general']),
  fitnessGoal: z.string().max(120).optional().default(''),
  preferredContactMethod: z.enum(['whatsapp', 'phone', 'email']),
  preferredVisitDate: z.string().max(10).refine(value => {
    if (!value) return true;
    const parsed = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }, 'Use a valid visit date.').optional().default(''),
  message: z.string().max(1200).optional().default(''),
  sourcePage: z.string().max(200).optional().default(''),
  utmSource: z.string().max(200).optional().default(''),
  utmMedium: z.string().max(200).optional().default(''),
  utmCampaign: z.string().max(200).optional().default(''),
  utmContent: z.string().max(200).optional().default(''),
  utmTerm: z.string().max(200).optional().default(''),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(''),
}).superRefine((value, context) => {
  if (value.preferredContactMethod === 'email' && !value.email) {
    context.addIssue({ code: 'custom', path: ['email'], message: 'An email address is required for email contact.' });
  }
});

const attempts = new Map<string, { count: number; until: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 8;

export default async function handler(req: LeadRequest, res: LeadResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Use POST to submit an enquiry.' });
  }
  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > 12_000) return res.status(413).json({ message: 'The enquiry is too large.' });
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.until > now && current.count >= MAX_ATTEMPTS) {
    return res.status(429).json({ message: 'Please wait a few minutes before trying again.' });
  }
  const next = !current || current.until <= now ? { count: 1, until: now + WINDOW_MS } : { ...current, count: current.count + 1 };
  attempts.set(ip, next);

  const body = req.body && typeof req.body === 'object' ? req.body as Record<string, unknown> : {};
  if (JSON.stringify(body).length > 12_000) return res.status(413).json({ message: 'The enquiry is too large.' });
  if (typeof body.website === 'string' && body.website.length > 0) return res.status(200).json({ ok: true });
  const parsed = schema.safeParse(body);
  if (!parsed.success) return res.status(400).json({ message: 'Please check the enquiry details and try again.' });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return res.status(503).json({ message: 'Online enquiry storage is not configured.' });

  const value = parsed.data;
  const record = {
    full_name: value.fullName,
    phone: value.phone,
    email: value.email || null,
    membership_interest: value.membershipInterest,
    fitness_goal: value.fitnessGoal || null,
    preferred_contact_method: value.preferredContactMethod,
    preferred_visit_date: value.preferredVisitDate || null,
    message: value.message || null,
    source_page: value.sourcePage || null,
    utm_source: value.utmSource || null,
    utm_medium: value.utmMedium || null,
    utm_campaign: value.utmCampaign || null,
    utm_content: value.utmContent || null,
    utm_term: value.utmTerm || null,
    consent: value.consent,
    status: 'new',
  };

  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/leads`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(record),
    });
    if (!response.ok) {
      console.error('Lead persistence failed with status', response.status);
      return res.status(502).json({ message: 'We could not save the enquiry. Please try WhatsApp instead.' });
    }
    return res.status(201).json({ ok: true });
  } catch {
    return res.status(502).json({ message: 'We could not reach the enquiry service. Please try WhatsApp instead.' });
  }
}
