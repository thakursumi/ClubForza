export const siteConfig = {
  name: 'Club Forza',
  branch: 'Dwarka Sector 17',
  phoneDisplay: '+91 83686 48979',
  phoneTel: '+918368648979',
  whatsapp: 'https://wa.me/918368648979',
  instagram: 'https://www.instagram.com/clubforzadwarkasector17/',
  address: {
    lines: ['C-8, Pocket-8', '2nd–3rd Floor', 'Dwarka Sector 17', 'New Delhi – 110075'],
    mapQuery: 'C-8, Pocket-8, Dwarka Sector 17, New Delhi 110075',
  },
  launchMode: false,
  announcement: '',
  hours: null as string | null,
  canonicalBase: import.meta.env.VITE_SITE_URL ?? '',
  analytics: {
    ga4Id: import.meta.env.VITE_GA4_ID ?? '',
    gtmId: import.meta.env.VITE_GTM_ID ?? '',
    metaPixelId: import.meta.env.VITE_META_PIXEL_ID ?? '',
    googleAdsId: import.meta.env.VITE_GOOGLE_ADS_ID ?? '',
  },
};

export type TrainingInterest = {
  id: string;
  name: string;
  goal: string;
  description: string;
  image: string;
  alt: string;
};

// These are enquiry interests, not a claim that every service is currently offered.
export const trainingInterests: TrainingInterest[] = [
  { id: 'strength', name: 'Strength training', goal: 'Build strength', description: 'A considered approach to resistance training, technique and steady progression.', image: '/images/strength.jpg', alt: 'Athlete preparing a barbell in a dark training space' },
  { id: 'endurance', name: 'Cardio & endurance', goal: 'Improve endurance', description: 'Explore ways to build stamina and make movement a consistent part of your week.', image: '/images/cardio.jpg', alt: 'Athlete running on a treadmill beneath cool blue light' },
  { id: 'coaching', name: 'Personal coaching', goal: 'Train with guidance', description: 'Ask the team about guidance that could fit your experience and individual goals.', image: '/images/coaching.jpg', alt: 'Coach and athlete discussing a training movement' },
  { id: 'functional', name: 'Functional fitness', goal: 'Move with confidence', description: 'A goal-led training interest focused on movement, control and everyday capability.', image: '/images/functional.jpg', alt: 'Athlete working through a functional training movement' },
];

export const membershipInterests = [
  { id: 'individual', title: 'Individual', summary: 'Ask about membership for your own training routine.' },
  { id: 'couple', title: 'Couple', summary: 'Enquire about training alongside someone you know.' },
  { id: 'coaching', title: 'Coaching', summary: 'Talk through the guidance you are looking for.' },
];

export const galleryImages = [
  { src: '/images/strength.jpg', alt: 'Athlete preparing a barbell in a dark training space', category: 'Training', title: 'Find your starting point' },
  { src: '/images/interior.jpg', alt: 'Premium gym floor with strength equipment and dramatic lighting', category: 'Interiors', title: 'A space for the work' },
  { src: '/images/cardio.jpg', alt: 'Athlete running on a treadmill beneath cool blue light', category: 'Training', title: 'Keep your pace' },
  { src: '/images/equipment.jpg', alt: 'Close view of strength equipment in a low-lit gym', category: 'Equipment', title: 'Built for every rep' },
  { src: '/images/coaching.jpg', alt: 'Coach and athlete discussing a training movement', category: 'Training', title: 'Progress with purpose' },
  { src: '/images/functional.jpg', alt: 'Athlete working through a functional training movement', category: 'Training', title: 'Move with intent' },
];

export const faqs = [
  { question: 'How can I find out about membership?', answer: 'Send an enquiry using the membership form, call the club, or start a WhatsApp conversation. The team can share current options and details.' },
  { question: 'Can I ask about visiting the club?', answer: 'Yes. Contact the team to request a visit and ask which times are available. A visit is only confirmed after the club replies.' },
  { question: 'Where is Club Forza Dwarka Sector 17?', answer: 'The profile lists C-8, Pocket-8, 2nd–3rd Floor, Dwarka Sector 17, New Delhi – 110075.' },
  { question: 'Are prices or opening hours listed online?', answer: 'Current prices and opening hours have not been confirmed for this page. Please contact the club directly for the latest information.' },
];

export function whatsappUrl(message: string) {
  return `${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function trackEvent(name: string, detail: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  w.dataLayer?.push({ event: name, ...detail });
  w.gtag?.('event', name, detail);
}
