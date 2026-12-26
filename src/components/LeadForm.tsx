import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Check, LoaderCircle, MessageCircle } from 'lucide-react';
import { siteConfig, trackEvent, whatsappUrl } from '../data/siteConfig';

const leadSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name.').max(100, 'Please keep your name under 100 characters.'),
  phone: z.string().trim().refine(value => {
    const digits = value.replace(/\D/g, '');
    const national = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    return /^[6-9]\d{9}$/.test(national);
  }, 'Enter a valid 10-digit Indian mobile number.'),
  email: z.union([z.literal(''), z.string().trim().email('Enter a valid email address.')]).optional(),
  membershipInterest: z.string().min(1, 'Choose what you would like to enquire about.'),
  fitnessGoal: z.string().optional(),
  preferredContactMethod: z.enum(['whatsapp', 'phone', 'email']),
  preferredVisitDate: z.string().optional(),
  message: z.string().max(1200, 'Please keep your message under 1,200 characters.').optional(),
  consent: z.boolean().refine(value => value, 'Please agree to be contacted about this enquiry.'),
  website: z.string().max(0).optional(),
}).superRefine((values, context) => {
  if (values.preferredContactMethod === 'email' && !values.email) {
    context.addIssue({ code: 'custom', path: ['email'], message: 'Add an email address or choose WhatsApp or phone.' });
  }
});

type LeadValues = z.infer<typeof leadSchema>;
const interests = [
  { value: 'individual', label: 'Individual membership' },
  { value: 'couple', label: 'Couple membership' },
  { value: 'coaching', label: 'Personal coaching enquiry' },
  { value: 'visit', label: 'Request a club visit' },
  { value: 'general', label: 'General enquiry' },
];

function getWhatsAppMessage(values: LeadValues) {
  const phone = values.phone.replace(/\D/g, '');
  const details = [
    `Hi Club Forza, I'm ${values.fullName}.`,
    `I'd like to enquire about ${interests.find(x => x.value === values.membershipInterest)?.label.toLowerCase() ?? 'membership'}`,
    values.fitnessGoal ? `My training interest is ${values.fitnessGoal}.` : '',
    values.preferredVisitDate ? `I would like to request a visit around ${values.preferredVisitDate}; please confirm available times.` : '',
    `You can reach me at ${phone}.`,
    values.message ? `Message: ${values.message}` : '',
  ].filter(Boolean);
  return details.join(' ');
}

export function LeadForm({ initialInterest = '', initialGoal = '', compact = false }: { initialInterest?: string; initialGoal?: string; compact?: boolean }) {
  const [state, setState] = useState<{ kind: 'idle' | 'loading' | 'sent' | 'fallback' | 'error'; message?: string; whatsapp?: string }>({ kind: 'idle' });
  const formStarted = useRef(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      fullName: '', phone: '', email: '', membershipInterest: initialInterest || 'individual', fitnessGoal: initialGoal,
      preferredContactMethod: 'whatsapp', preferredVisitDate: '', message: '', consent: false, website: '',
    },
  });
  const interest = watch('membershipInterest');

  const submit = async (values: LeadValues) => {
    setState({ kind: 'loading' });
    if (values.membershipInterest === 'visit') trackEvent('visit_request', { source: 'membership_form' });
    const params = new URLSearchParams(window.location.search);
    const payload = {
      ...values,
      phone: (() => { const digits = values.phone.replace(/\D/g, ''); return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits; })(),
      sourcePage: window.location.pathname,
      utmSource: params.get('utm_source') ?? '', utmMedium: params.get('utm_medium') ?? '',
      utmCampaign: params.get('utm_campaign') ?? '', utmContent: params.get('utm_content') ?? '', utmTerm: params.get('utm_term') ?? '',
    };
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
      });
      const body = await response.json().catch(() => ({})) as { message?: string; ok?: boolean };
      const jsonResponse = response.headers.get('content-type')?.includes('application/json') ?? false;
      if (response.ok && jsonResponse && body.ok === true) {
        setState({ kind: 'sent', message: 'Your enquiry has been received. The Club Forza team will be in touch.' });
        trackEvent('generate_lead', { interest: values.membershipInterest });
        return;
      }
      if (response.status === 404 || response.status === 503 || !jsonResponse) {
        setState({ kind: 'fallback', message: 'Online enquiry storage is not connected here. Continue in WhatsApp and your message will go directly to the club.', whatsapp: whatsappUrl(getWhatsAppMessage(values)) });
        return;
      }
      setState({ kind: 'error', message: body.message || 'We could not send that enquiry. Please try again or contact the club directly.' });
    } catch {
      setState({ kind: 'fallback', message: 'We could not reach the enquiry service. Continue in WhatsApp and your message will go directly to the club.', whatsapp: whatsappUrl(getWhatsAppMessage(values)) });
    }
  };

  const fieldError = (name: keyof LeadValues) => errors[name]?.message ? <span className="field-error" id={`${name}-error`}>{String(errors[name]?.message)}</span> : null;
  const labelProps = (name: keyof LeadValues) => ({ 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${name}-error` : undefined } as const);

  return <div className={`lead-form-wrap ${compact ? 'lead-form-compact' : ''}`}>
    {state.kind === 'sent' ? <div className="form-success" role="status"><span className="success-icon"><Check /></span><p className="eyebrow">ENQUIRY SENT</p><h3>We'll take it from here.</h3><p>{state.message}</p><a href={`tel:${siteConfig.phoneTel}`} className="text-link">Call the club <ArrowRight size={15} /></a></div> : <form className="lead-form" onFocusCapture={() => { if (!formStarted.current) { formStarted.current = true; trackEvent('membership_form_start'); } }} onSubmit={handleSubmit(submit)} noValidate>
      <div className="form-heading"><p className="eyebrow">START A CONVERSATION</p><h3>{compact ? 'Let’s talk training.' : 'Make your next move.'}</h3><p>Share a few details. The team can help with current membership and visit information.</p></div>
      <div className="form-grid">
        <div className="field"><label htmlFor="fullName">Full name <b>*</b></label><input id="fullName" autoComplete="name" placeholder="Your name" {...register('fullName')} {...labelProps('fullName')} />{fieldError('fullName')}</div>
        <div className="field"><label htmlFor="phone">Mobile number <b>*</b></label><input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" {...register('phone')} {...labelProps('phone')} />{fieldError('phone')}</div>
        <div className="field"><label htmlFor="email">Email <span>OPTIONAL</span></label><input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} {...labelProps('email')} />{fieldError('email')}</div>
        <div className="field"><label htmlFor="membershipInterest">I'm interested in <b>*</b></label><select id="membershipInterest" {...register('membershipInterest')} {...labelProps('membershipInterest')}>
          <option value="">Choose an enquiry</option>{interests.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>{fieldError('membershipInterest')}</div>
        <div className="field"><label htmlFor="fitnessGoal">Training interest <span>OPTIONAL</span></label><select id="fitnessGoal" {...register('fitnessGoal')}><option value="">Choose a goal</option><option>Build strength</option><option>Improve endurance</option><option>General fitness</option><option>Body composition</option><option>Return to training</option><option>I'd like to discuss it</option></select></div>
        <div className="field"><label htmlFor="preferredContactMethod">Preferred contact <b>*</b></label><select id="preferredContactMethod" {...register('preferredContactMethod')}><option value="whatsapp">WhatsApp</option><option value="phone">Phone call</option><option value="email">Email</option></select></div>
        {interest === 'visit' && <div className="field"><label htmlFor="preferredVisitDate">Preferred visit date <span>REQUEST ONLY</span></label><input id="preferredVisitDate" type="date" min={new Date().toISOString().slice(0, 10)} {...register('preferredVisitDate')} /></div>}
        <div className="field field-wide"><label htmlFor="message">Anything else? <span>OPTIONAL</span></label><textarea id="message" rows={3} placeholder="Tell us what you’d like to know." {...register('message')} {...labelProps('message')} />{fieldError('message')}</div>
      </div>
      <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" tabIndex={-1} autoComplete="off" {...register('website')} /></div>
      <label className="consent-check"><input type="checkbox" {...register('consent')} aria-describedby={errors.consent ? 'consent-error' : undefined} /><span>I agree to be contacted about this enquiry and have read the <a href="/privacy" target="_blank">privacy notice</a>. <b>*</b></span></label>{fieldError('consent')}
      <div className="form-actions"><button className="button button-primary" type="submit" disabled={isSubmitting || state.kind === 'loading'}>{state.kind === 'loading' ? <><LoaderCircle size={17} className="spin" /> Sending</> : <>Send enquiry <ArrowRight size={16} /></>}</button><span>Or call <a href={`tel:${siteConfig.phoneTel}`} onClick={() => trackEvent('call_click', { placement: 'form' })}>{siteConfig.phoneDisplay}</a></span></div>
      {state.message && <div className={`form-feedback ${state.kind}`} role={state.kind === 'error' ? 'alert' : 'status'}>{state.message}{state.kind === 'fallback' && state.whatsapp && <a className="button button-outline" href={state.whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click', { placement: 'form_fallback' })}><MessageCircle size={17} /> Continue in WhatsApp <ArrowRight size={15} /></a>}</div>}
    </form>}
  </div>;
}
