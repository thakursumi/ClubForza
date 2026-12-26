import { Link } from 'react-router-dom';
import type { CSSProperties, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { GoalSelector } from '../components/GoalSelector';
import { faqs, galleryImages, membershipInterests, siteConfig, trackEvent, trainingInterests } from '../data/siteConfig';

function SectionHeading({ kicker, title, light = true, detail }: { kicker: string; title: ReactNode; light?: boolean; detail?: string }) {
  return <div className={`section-heading ${light ? '' : 'section-heading-dark'}`}><p className="eyebrow"><i />{kicker}</p><h2>{title}</h2>{detail && <p className="heading-detail">{detail}</p>}</div>;
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return <section className="hero" aria-labelledby="hero-title">
    <img className="hero-image" src="/images/forza-hero.jpg" alt="" fetchPriority="high" />
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-blue-cut" aria-hidden="true" />
    <div className="hero-content wrap">
      <motion.p className="eyebrow hero-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>CLUB FORZA <span>/</span> DWARKA SECTOR 17</motion.p>
      <motion.h1 id="hero-title" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, delay: 0.07 }}>BUILT<br /><em>DIFFERENT.</em></motion.h1>
      <motion.p className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.19 }}>Training starts with a choice.<br />Make yours count.</motion.p>
      <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.27 }}>
        <Link to="/membership" className="button button-primary" onClick={() => trackEvent('membership_cta_click', { placement: 'hero' })}>Explore membership <ArrowRight size={17} /></Link>
        <a className="hero-secondary" href="#story">Discover the club <ArrowDown size={15} /></a>
      </motion.div>
    </div>
    <div className="hero-side-note"><span>DISCIPLINE</span><i /> <span>FOCUS</span><i /><span>RESULTS</span></div>
    <div className="hero-bottom wrap"><span className="hero-location"><i className="location-dot" /> DWARKA · SECTOR 17 · NEW DELHI</span><a className="hero-scroll" href="#story"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></a><span className="hero-index">01 <i /> 06</span></div>
  </section>;
}

export function Home() {
  return <>
    <Helmet><title>Club Forza Dwarka Sector 17 | Fitness &amp; Strength Training</title><meta name="description" content="Explore Club Forza in Dwarka Sector 17, New Delhi. Discover the training environment and enquire about membership." /><meta property="og:title" content="Club Forza Dwarka Sector 17 | Fitness &amp; Strength Training" /><meta property="og:description" content="Train with intent. Find your stronger self at Club Forza, Dwarka Sector 17." />{siteConfig.canonicalBase && <link rel="canonical" href={siteConfig.canonicalBase} />}<script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'ExerciseGym', name: `${siteConfig.name} ${siteConfig.branch}`, telephone: siteConfig.phoneTel, address: { '@type': 'PostalAddress', streetAddress: 'C-8, Pocket-8, 2nd–3rd Floor', addressLocality: 'Dwarka Sector 17, New Delhi', postalCode: '110075', addressCountry: 'IN' }, ...(siteConfig.canonicalBase ? { url: siteConfig.canonicalBase } : {}) })}</script></Helmet>
    {siteConfig.launchMode && siteConfig.announcement && <div className="announcement"><span>{siteConfig.announcement}</span><Link to="/membership">ASK THE TEAM <ArrowUpRight size={13} /></Link></div>}
    <Hero />
    <section className="statement-section" id="story">
      <div className="statement-top wrap"><span className="eyebrow">01 / THE FORZA MINDSET</span><span className="statement-mark" aria-hidden="true">F.</span></div>
      <div className="statement-body wrap"><h2>THIS IS WHERE<br /><span>DISCIPLINE</span><br />BECOMES <em>IDENTITY.</em></h2><div className="statement-aside"><i className="blue-rule" /><p>Not a finish line. Not a quick fix. A place to turn up, put in the work and keep building—one decision at a time.</p><span className="eyebrow">TRAIN · TRIUMPH · TRANSFORM</span></div></div>
    </section>
    <section className="training-section section-pad">
      <div className="wrap"><div className="training-intro"><SectionHeading kicker="02 / TRAIN WITH INTENT" title={<>FIND YOUR<br /><span>STRONGER SELF.</span></>} detail="Start with what matters to you. Ask the team about current training options at Dwarka Sector 17." /><Link className="text-link training-more" to="/programs">Explore training interests <ArrowRight size={15} /></Link></div>
        <div className="training-panels">{trainingInterests.map((item, i) => <Link key={item.id} className="training-panel" to={`/programs#${item.id}`} style={{ '--panel-index': i } as CSSProperties}><img src={item.image} alt={item.alt} loading="lazy" /><span className="panel-number">0{i + 1} / TRAINING INTEREST</span><div className="panel-copy"><h3>{item.name}</h3><p>{item.description}</p><span className="panel-arrow"><ArrowUpRight size={19} /></span></div><span className="panel-line" /></Link>)}</div>
        <p className="image-note">Training categories shown as enquiry interests. Please ask the club about current availability.</p>
      </div>
    </section>
    <section className="approach-section section-pad">
      <div className="wrap approach-grid"><div className="approach-image image-frame"><img src="/images/interior.jpg" alt="A cinematic campaign view of strength equipment in a gym" loading="lazy" /><span className="image-stamp">FORZA<br />MINDSET<br /><b>01—04</b></span><span className="image-caption">DISCIPLINE IS A PRACTICE.</span></div><div className="approach-copy"><p className="eyebrow"><i />03 / A DIFFERENT STANDARD</p><h2>NOT MADE FOR<br />EVERYONE.<br /><span>MADE FOR THOSE<br />WHO CHOOSE MORE.</span></h2><p className="approach-lead">A strong routine is built in the ordinary moments: showing up, learning, and returning to the work.</p><div className="principles">{['TRAIN WITH INTENT', 'BUILD AT YOUR PACE', 'OWN YOUR PROGRESS', 'RAISE YOUR STANDARD'].map((text, i) => <div className="principle" key={text}><span>0{i + 1}</span><b>{text}</b><ArrowUpRight size={15} /></div>)}</div><Link className="text-link" to="/about">Discover the Forza mindset <ArrowRight size={15} /></Link></div></div>
    </section>
    <section className="manifesto-section">
      <img src="/images/equipment.jpg" alt="" loading="lazy" /><div className="manifesto-shade" /><div className="manifesto-content wrap"><p className="eyebrow">THE WORK CHANGES EVERYTHING</p><h2>NO LIMITS.<br /><span>JUST PROGRESS.</span></h2><Link to="/membership" className="button button-outline">Start a conversation <ArrowRight size={16} /></Link></div><span className="manifesto-side">BUILT TODAY. STRONG TOMORROW.</span>
    </section>
    <section className="goal-section section-pad"><div className="wrap"><div className="goal-header"><SectionHeading kicker="04 / MAKE IT YOURS" title={<>WHAT ARE YOU<br /><span>TRAINING FOR?</span></>} detail="There is no single way to begin. Choose a direction and start a conversation." /><span className="goal-ghost" aria-hidden="true">GO.</span></div><GoalSelector /></div></section>
    <section className="gallery-section section-pad"><div className="wrap"><div className="gallery-header"><SectionHeading kicker="05 / A CLOSER LOOK" title={<>INSIDE<br /><span>THE STANDARD.</span></>} detail="A campaign view of the training mindset. Ask the club for current venue details." /><Link className="text-link" to="/gallery">View visual gallery <ArrowRight size={15} /></Link></div><div className="home-gallery-grid">{galleryImages.slice(0, 4).map((image, i) => <Link to="/gallery" className={`home-gallery-item home-gallery-${i + 1}`} key={image.src}><img src={image.src} alt={image.alt} loading="lazy"/><span>{image.title}<ArrowUpRight size={15} /></span></Link>)}</div><p className="image-note">Illustrative campaign photography; images do not depict the Dwarka Sector 17 premises.</p></div></section>
    <section className="membership-section section-pad"><div className="wrap membership-layout"><div className="membership-intro"><p className="eyebrow"><i />06 / YOUR COMMITMENT</p><h2>YOUR COMMITMENT.<br /><span>YOUR CLUB.</span></h2><p>Ask the team about the membership options available today. No prices or packages are assumed here.</p><Link to="/membership" className="button button-primary" onClick={() => trackEvent('membership_cta_click', { placement: 'membership_preview' })}>Membership enquiries <ArrowRight size={16} /></Link><span className="membership-graphic" aria-hidden="true">CF</span></div><div className="membership-options">{membershipInterests.map((item, i) => <Link to={`/membership?interest=${item.id}`} className="membership-option" key={item.id}><span className="membership-number">0{i + 1}</span><div><h3>{item.title}</h3><p>{item.summary}</p></div><span className="membership-arrow"><ArrowUpRight size={18} /></span></Link>)}</div></div></section>
    <section className="social-proof section-pad"><div className="wrap proof-grid"><div><p className="eyebrow">A NOTE FROM FORZA</p><blockquote>“The standard is built in the reps nobody sees.”</blockquote><p className="proof-caption">An idea to train by. No shortcuts, no borrowed stories—just a reason to show up again.</p></div><div className="proof-stamp"><span>DISCIPLINE</span><i /><span>FOCUS</span><i /><span>RESULTS</span><b>CF</b></div><div className="proof-link"><span className="eyebrow">THE MOVEMENT, IN REAL TIME</span><a href={siteConfig.instagram} target="_blank" rel="noreferrer" onClick={() => trackEvent('instagram_click', { placement: 'home_social' })}>Follow Club Forza on Instagram <ArrowUpRight size={16} /></a><span>See the latest from Dwarka Sector 17</span></div></div></section>
    <section className="social-section"><div className="wrap social-top"><div><p className="eyebrow"><i />CLUB FORZA / DWARKA 17</p><h2>THE FORZA<br /><span>MOVEMENT.</span></h2></div><a href={siteConfig.instagram} className="button button-outline" target="_blank" rel="noreferrer" onClick={() => trackEvent('instagram_click', { placement: 'social_section' })}>Follow on Instagram <ArrowUpRight size={16} /></a></div><div className="social-tiles">{galleryImages.slice(0, 4).map((image, i) => <a key={image.src} href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label={`${image.title} — view Club Forza on Instagram`}><img src={image.src} alt="" loading="lazy"/><span>0{i + 1} <ArrowUpRight size={14} /></span></a>)}</div></section>
    <section className="final-cta"><div className="cta-blue-shape" /><div className="wrap final-cta-inner"><div><p className="eyebrow">ONE DECISION CAN CHANGE THE ROUTINE</p><h2>THE NEXT LEVEL<br /><span>STARTS HERE.</span></h2><p>Your goals deserve more than another promise. Start the conversation.</p></div><div className="cta-actions"><Link className="button button-white" to="/membership" onClick={() => trackEvent('membership_cta_click', { placement: 'final_cta' })}>Enquire about membership <ArrowRight size={17} /></Link><a href={`tel:${siteConfig.phoneTel}`} onClick={() => trackEvent('call_click', { placement: 'final_cta' })}>Call Club Forza <ArrowUpRight size={15} /></a></div></div></section>
    <section className="faq-strip"><div className="wrap faq-strip-inner"><div><p className="eyebrow">GOOD TO KNOW</p><h2>BEFORE YOU<br />BEGIN.</h2></div><div className="faq-list">{faqs.slice(0, 3).map(faq => <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>)}</div><Link to="/contact" className="text-link">More questions? Get in touch <ArrowRight size={15} /></Link></div></section>
  </>;
}
