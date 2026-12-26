import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GoalSelector } from '../components/GoalSelector';
import { LeadForm } from '../components/LeadForm';
import { faqs, galleryImages, membershipInterests, siteConfig, trackEvent, trainingInterests, whatsappUrl } from '../data/siteConfig';

export function PageMeta({ title, description, path }: { title: string; description: string; path: string }) {
  const canonical = siteConfig.canonicalBase ? `${siteConfig.canonicalBase.replace(/\/$/, '')}${path === '/' ? '' : path}` : '';
  return <Helmet><title>{title} | Club Forza Dwarka 17</title><meta name="description" content={description} /><meta property="og:title" content={`${title} | Club Forza Dwarka 17`} /><meta property="og:description" content={description} /><meta property="og:type" content="website" />{canonical && <link rel="canonical" href={canonical} />}</Helmet>;
}

function InnerHero({ index, kicker, title, emphasis, copy, image, alt }: { index: string; kicker: string; title: string; emphasis: string; copy: string; image: string; alt: string }) {
  return <section className="inner-hero"><img src={image} alt={alt} fetchPriority="high"/><div className="inner-hero-shade"/><div className="wrap inner-hero-content"><p className="eyebrow"><i />{kicker}</p><h1>{title}<br/><span>{emphasis}</span></h1><p>{copy}</p><span className="inner-hero-index">{index} <i /> 06</span></div><div className="inner-hero-mark">CF</div></section>;
}

function ContactBand({ title = 'One conversation can be a start.' }: { title?: string }) {
  return <section className="contact-band"><div className="wrap contact-band-inner"><div><p className="eyebrow">DWARKA SECTOR 17 · NEW DELHI</p><h2>{title}</h2></div><div className="contact-band-actions"><Link className="button button-primary" to="/membership">Make an enquiry <ArrowRight size={16}/></Link><a href={`tel:${siteConfig.phoneTel}`} onClick={() => trackEvent('call_click', { placement: 'contact_band' })}>{siteConfig.phoneDisplay} <ArrowUpRight size={15}/></a></div></div></section>;
}

export function AboutPage() {
  return <><PageMeta title="About the Club" description="Discover the Club Forza mindset: discipline, focus and steady progress at Dwarka Sector 17, New Delhi." path="/about"/>
    <InnerHero index="01" kicker="THE CLUB / DWARKA SECTOR 17" title="BUILT ON DISCIPLINE." emphasis="DRIVEN BY PROGRESS." copy="A training space for people who choose to keep showing up." image="/images/interior.jpg" alt="Illustrative campaign view of a dark gym floor"/>
    <section className="about-statement section-pad"><div className="wrap about-statement-grid"><p className="eyebrow">01 / WHAT WE BELIEVE</p><h2>THE WORK<br />IS <span>YOURS.</span></h2><div><i className="blue-rule"/><p>Every person arrives with a different reason to begin. Club Forza is built around a simple idea: training with intent can become a stronger part of everyday life.</p><p>This is a place to make a commitment, learn as you go, and give progress the time it deserves.</p></div></div></section>
    <section className="about-image-story"><img src="/images/strength.jpg" alt="Illustrative image of an athlete preparing for a strength training set" loading="lazy"/><div className="about-image-copy"><p className="eyebrow">DISCIPLINE / FOCUS / RESULTS</p><h2>SHOW UP.<br/><span>THEN SHOW UP AGAIN.</span></h2><p>Progress is rarely one dramatic moment. More often, it is a routine you return to with care.</p></div></section>
    <section className="about-pillars section-pad"><div className="wrap"><div className="about-pillars-head"><p className="eyebrow">02 / THE FORZA APPROACH</p><h2>A STANDARD<br />YOU <span>SET.</span></h2></div><div className="about-pillar-list">{[
      ['01', 'Purpose over noise', 'Choose a direction that matters to you. Let consistency do the talking.'],
      ['02', 'Progress takes practice', 'Build a routine at a pace you can return to. Every session adds to the work.'],
      ['03', 'Your effort, your measure', 'Make the commitment personal. Keep the focus on what you can do next.'],
    ].map(item => <article className="about-pillar" key={item[0]}><span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p><ArrowUpRight size={18}/></article>)}</div><p className="image-note">Images are illustrative campaign photography and do not represent a verified view of the Sector 17 club.</p></div></section>
    <ContactBand title="Make the first move."/>
  </>;
}

export function ProgramsPage() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Strength', 'Endurance', 'Coaching', 'Functional'];
  const filtered = trainingInterests.filter(item => filter === 'All' || item.goal.toLowerCase().includes(filter.toLowerCase()) || item.name.toLowerCase().includes(filter.toLowerCase()));
  return <><PageMeta title="Training Interests" description="Explore training interests at Club Forza Dwarka Sector 17 and enquire about current availability and options." path="/programs"/>
    <InnerHero index="02" kicker="TRAINING / FIND YOUR DIRECTION" title="FIND YOUR" emphasis="STRONGER SELF." copy="Different goals. One good place to start: a conversation about what you want from training." image="/images/cardio.jpg" alt="Illustrative campaign image of an athlete running"/>
    <section className="programs-intro section-pad"><div className="wrap programs-intro-grid"><p className="eyebrow">THE TRAINING MENU</p><h2>START WITH<br /><span>YOUR WHY.</span></h2><div><p>Choose a training interest to explore. Availability, format and guidance can vary—contact the club for current options at Dwarka Sector 17.</p><div className="filter-row" aria-label="Filter training interests">{categories.map(item => <button key={item} className={filter === item ? 'filter-chip active' : 'filter-chip'} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div></div></div></section>
    <section className="program-list-section"><div className="wrap program-list">{filtered.map((item, i) => <article id={item.id} className="program-row" key={item.id}><div className="program-row-image"><img src={item.image} alt={item.alt} loading="lazy"/><span>CAMPAIGN VISUAL · 0{i + 1}</span></div><div className="program-row-copy"><p className="eyebrow">0{i + 1} / TRAINING INTEREST</p><h2>{item.name}</h2><p className="program-goal">A direction to explore / {item.goal}</p><p>{item.description}</p><div className="program-row-foot"><span>ASK ABOUT CURRENT AVAILABILITY</span><Link to={`/membership?goal=${encodeURIComponent(item.goal)}`} className="text-link">Talk to our team <ArrowRight size={15}/></Link></div></div></article>)}</div><p className="wrap image-note">These categories describe enquiry interests only. They are not a confirmed list of currently available services.</p></section>
    <section className="training-guidance section-pad"><div className="wrap"><div className="guidance-heading"><p className="eyebrow">A PLACE TO BEGIN</p><h2>WHAT ARE YOU<br/><span>TRAINING FOR?</span></h2><p>Pick a direction, then ask the team what may fit your routine.</p></div><GoalSelector/></div></section>
    <section className="faq-full section-pad"><div className="wrap faq-full-grid"><div><p className="eyebrow">QUESTIONS, ANSWERED</p><h2>GOOD TO<br/><span>KNOW.</span></h2></div><div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div></div></section><ContactBand title="Your next set starts with a question."/>
  </>;
}

export function MembershipPage() {
  const [params] = useSearchParams();
  const interest = params.get('interest') || '';
  const goal = params.get('goal') || '';
  return <><PageMeta title="Membership Enquiries" description="Ask Club Forza Dwarka Sector 17 about current membership options, training interests and requesting a visit." path="/membership"/>
    <InnerHero index="03" kicker="MEMBERSHIP / MAKE IT YOURS" title="YOUR COMMITMENT." emphasis="YOUR CLUB." copy="Ask the team about current membership options and find a way to begin that feels right for you." image="/images/equipment.jpg" alt="Illustrative campaign image of premium strength equipment"/>
    <section className="membership-detail section-pad"><div className="wrap"><div className="membership-detail-head"><p className="eyebrow">NO ONE-SIZE-FITS-ALL ANSWER</p><h2>A ROUTINE THAT<br/><span>STARTS WITH YOU.</span></h2><p>Membership information can change. Contact the team for current plans, prices and availability—none are assumed on this page.</p></div><div className="membership-detail-options">{membershipInterests.map((item, i) => <Link className={`membership-detail-option interest-${item.id}`} to={`?interest=${item.id}#enquiry`} key={item.id}><span>0{i + 1} / ENQUIRY</span><h3>{item.title}</h3><p>{item.summary}</p><b>Ask the team <ArrowUpRight size={16}/></b></Link>)}</div><p className="image-note">These are enquiry categories, not confirmed live packages or offers.</p></div></section>
    <section className="membership-goal section-pad"><div className="wrap"><div className="goal-header"><div className="section-heading"><p className="eyebrow"><i/>A TRAINING DIRECTION</p><h2>WHAT ARE YOU<br/><span>WORKING TOWARD?</span></h2><p className="heading-detail">Choose a goal to carry into your enquiry.</p></div></div><GoalSelector/></div></section>
    <section className="enquiry-section section-pad" id="enquiry"><div className="wrap enquiry-layout"><div className="enquiry-intro"><p className="eyebrow">THE CONVERSATION STARTS HERE</p><h2>TAKE THE<br/><span>FIRST STEP.</span></h2><p>Tell us what you have in mind. A visit date is a request only; the club will confirm available times directly.</p><div className="enquiry-contact"><a href={`tel:${siteConfig.phoneTel}`} onClick={() => trackEvent('call_click', { placement: 'membership_page' })}>{siteConfig.phoneDisplay} <ArrowUpRight size={15}/></a><span>C-8, Pocket-8 · Dwarka Sector 17</span></div></div><LeadForm initialInterest={interest} initialGoal={goal}/></div></section>
    <section className="faq-full section-pad"><div className="wrap faq-full-grid"><div><p className="eyebrow">BEFORE YOU DECIDE</p><h2>THE<br/><span>DETAILS.</span></h2></div><div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div></div></section>
  </>;
}

export function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const location = useLocation();
  const filters = ['All', ...Array.from(new Set(galleryImages.map(image => image.category)))];
  const filtered = galleryImages.map((image, i) => ({ ...image, original: i })).filter(image => filter === 'All' || image.category === filter);
  const activeImage = active === null ? null : galleryImages[active];
  const visibleIndices = filtered.map(image => image.original);
  const move = (direction: number) => setActive(current => {
    if (current === null || visibleIndices.length === 0) return current;
    const position = visibleIndices.indexOf(current);
    return visibleIndices[(position + direction + visibleIndices.length) % visibleIndices.length];
  });
  useEffect(() => {
    if (active === null) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') move(1);
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'Tab') {
        const controls = document.querySelectorAll<HTMLElement>('.lightbox button');
        const first = controls[0]; const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prior; window.removeEventListener('keydown', onKey); previouslyFocused?.focus(); };
  }, [active]);
  useEffect(() => { setActive(null); }, [filter]);
  useEffect(() => { if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); }, [location.hash]);
  return <><PageMeta title="Campaign Gallery" description="Explore Club Forza campaign imagery and follow the official Instagram profile for current club updates." path="/gallery"/>
    <InnerHero index="04" kicker="THE SPACE / THE ENERGY / THE EXPERIENCE" title="A DIFFERENT" emphasis="KIND OF FOCUS." copy="A visual moodboard for the Club Forza training mindset. Explore the campaign imagery, then follow the club for current updates." image="/images/functional.jpg" alt="Illustrative campaign image of an athlete training"/>
    <section className="gallery-page section-pad" id="gallery"><div className="wrap"><div className="gallery-page-head"><div><p className="eyebrow">VISUAL CAMPAIGN / 01—06</p><h2>THE WORK<br/><span>IN FRAME.</span></h2></div><div><p>These images set the visual direction for Club Forza. They are illustrative campaign photography and do not depict the Dwarka Sector 17 premises.</p><div className="filter-row" aria-label="Filter gallery">{filters.map(item => <button key={item} className={filter === item ? 'filter-chip active' : 'filter-chip'} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div></div></div><div className="gallery-page-grid">{filtered.map((image, i) => <button type="button" className={`gallery-page-item gallery-tile-${i % 6}`} key={image.src} onClick={() => setActive(image.original)} aria-label={`Open image: ${image.title}`}><img src={image.src} alt={image.alt} loading="lazy"/><span className="gallery-tile-caption"><b>0{image.original + 1}</b>{image.title}<ArrowUpRight size={16}/></span></button>)}</div><div className="gallery-instagram"><span className="eyebrow">SEE WHAT'S CURRENT</span><a href={siteConfig.instagram} target="_blank" rel="noreferrer" onClick={() => trackEvent('instagram_click', { placement: 'gallery' })}>Follow the Dwarka 17 profile <ArrowUpRight size={16}/></a></div></div></section>
    <AnimatePresence>{activeImage && active !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}><button ref={closeRef} type="button" className="lightbox-close" aria-label="Close image viewer" onClick={() => setActive(null)}><X/></button><button type="button" className="lightbox-prev" aria-label="Previous image" onClick={event => { event.stopPropagation(); move(-1); }}><ChevronLeft/></button><figure onClick={event => event.stopPropagation()}><img src={activeImage.src} alt={activeImage.alt}/><figcaption><span>{activeImage.title}</span><small>Illustrative campaign image · {active + 1} / {galleryImages.length}</small></figcaption></figure><button type="button" className="lightbox-next" aria-label="Next image" onClick={event => { event.stopPropagation(); move(1); }}><ChevronRight/></button></motion.div>}</AnimatePresence>
    <ContactBand title="See the club for yourself."/>
  </>;
}

export function ContactPage() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.mapQuery)}`;
  return <><PageMeta title="Contact & Location" description="Contact Club Forza Dwarka Sector 17, New Delhi. Call, message on WhatsApp, or request a visit." path="/contact"/>
    <InnerHero index="05" kicker="DWARKA SECTOR 17 / NEW DELHI" title="LET'S GET" emphasis="TO WORK." copy="Questions about the club? Start with a call or message. The team can share the latest details." image="/images/coaching.jpg" alt="Illustrative campaign image of coaching and training"/>
    <section className="contact-page section-pad"><div className="wrap contact-page-grid"><div className="contact-details"><p className="eyebrow">FIND YOUR WAY HERE</p><h2>GOOD WORK<br/><span>STARTS LOCAL.</span></h2><div className="contact-detail-block"><span className="eyebrow">ADDRESS</span><p>{siteConfig.address.lines.map(line => <span key={line}>{line}<br/></span>)}</p><a href={mapUrl} className="text-link" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15}/></a></div><div className="contact-detail-block"><span className="eyebrow">CALL THE CLUB</span><a className="contact-phone" href={`tel:${siteConfig.phoneTel}`} onClick={() => trackEvent('call_click', { placement: 'contact_page' })}>{siteConfig.phoneDisplay} <ArrowUpRight size={15}/></a></div><div className="contact-detail-block"><span className="eyebrow">FOLLOW ALONG</span><a className="text-link" href={siteConfig.instagram} target="_blank" rel="noreferrer" onClick={() => trackEvent('instagram_click', { placement: 'contact_page' })}>Instagram / @clubforzadwarkasector17 <ArrowUpRight size={15}/></a></div><div className="map-panel"><div className="map-grid"/><span className="map-marker">CF</span><div className="map-info"><span className="eyebrow">CLUB FORZA</span><p>Dwarka Sector 17<br/>New Delhi</p><a href={mapUrl} target="_blank" rel="noreferrer">Open map <ArrowUpRight size={14}/></a></div></div></div><div className="contact-form-panel"><LeadForm compact/></div></div></section>
    <section className="contact-visit"><div className="wrap contact-visit-inner"><div><p className="eyebrow">THINKING OF A VISIT?</p><h2>ASK FOR A<br/><span>GOOD TIME.</span></h2><p>Send a request and the club can share available timings. Your preferred date is not a confirmed booking.</p></div><a className="button button-primary" href={whatsappUrl("Hi Club Forza, I'd like to request a club visit at Dwarka Sector 17. Please share the available timings.")} target="_blank" rel="noreferrer" onClick={() => { trackEvent('visit_request', { channel: 'whatsapp' }); trackEvent('whatsapp_click', { placement: 'visit_request' }); }}>Request a visit <ArrowRight size={16}/></a></div></section>
  </>;
}

export function PrivacyPage() {
  return <><PageMeta title="Privacy Notice" description="Privacy information for enquiries sent to Club Forza Dwarka Sector 17 through this website." path="/privacy"/><section className="legal-page section-pad"><div className="wrap legal-wrap"><Link to="/" className="text-link"><ArrowLeft size={15}/> Back home</Link><p className="eyebrow">CLUB FORZA / DWARKA SECTOR 17</p><h1>PRIVACY<br/><span>NOTICE.</span></h1><p className="legal-updated">Last updated: 26 October 2026</p><h2>Information you share</h2><p>If you use the enquiry form, the details you provide—including your name, phone number, optional email and enquiry—are used to respond to your request. A preferred visit date is a request and does not confirm an appointment.</p><h2>How form submission works</h2><p>Enquiry storage is only active when the website operator configures a secure service. If it is not available, this website will tell you and offer a WhatsApp link so your message goes directly to the club. The website does not claim to have stored a form when no service confirms it.</p><h2>Campaign parameters</h2><p>If you arrive through an advertising link, campaign parameters may be included with an enquiry so the source can be understood. Non-essential analytics are not loaded by this frontend by default.</p><h2>Contact</h2><p>For a privacy question about an enquiry, contact Club Forza Dwarka Sector 17 at <a href={`tel:${siteConfig.phoneTel}`}>{siteConfig.phoneDisplay}</a>. Ask the club for its current privacy and data-retention practices.</p></div></section></>;
}

export function TermsPage() {
  return <><PageMeta title="Website Terms" description="Basic terms for using the Club Forza Dwarka Sector 17 website." path="/terms"/><section className="legal-page section-pad"><div className="wrap legal-wrap"><Link to="/" className="text-link"><ArrowLeft size={15}/> Back home</Link><p className="eyebrow">CLUB FORZA / DWARKA SECTOR 17</p><h1>WEBSITE<br/><span>TERMS.</span></h1><p className="legal-updated">Last updated: 26 October 2026</p><h2>Enquiries and visits</h2><p>Website forms and WhatsApp messages are requests for information. A visit, membership, price or service is not confirmed until the club replies directly.</p><h2>Current information</h2><p>Opening hours, membership options, prices and available services may change. Contact Club Forza Dwarka Sector 17 for current details before making plans.</p><h2>Campaign imagery</h2><p>Images on this website are illustrative campaign visuals and may not show the actual Dwarka Sector 17 premises.</p><h2>Contact</h2><p>Questions about the website can be directed to Club Forza at <a href={`tel:${siteConfig.phoneTel}`}>{siteConfig.phoneDisplay}</a>.</p></div></section></>;
}

export function NotFoundPage() {
  return <section className="not-found"><div className="wrap"><p className="eyebrow">404 / WRONG TURN</p><h1>PAGE<br/><span>NOT FOUND.</span></h1><p>That link does not lead to this club.</p><Link className="button button-primary" to="/">Back to Club Forza <ArrowRight size={16}/></Link></div></section>;
}
