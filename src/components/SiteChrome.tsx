import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Menu, Phone, X } from 'lucide-react';
import { Brand } from './Brand';
import { siteConfig, trackEvent, whatsappUrl } from '../data/siteConfig';

const links = [
  { to: '/', label: 'Home' }, { to: '/about', label: 'The Club' }, { to: '/programs', label: 'Training' },
  { to: '/membership', label: 'Membership' }, { to: '/gallery', label: 'Gallery' }, { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  }, [location.pathname, reduceMotion]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
      if (event.key === 'Tab') {
        const focusable = document.querySelectorAll<HTMLElement>('.mobile-menu button, .mobile-menu a');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      menuButton.current?.focus();
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header id="top" className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{link.label}</NavLink>)}
          </nav>
          <div className="nav-actions">
            <a href={`tel:${siteConfig.phoneTel}`} className="nav-phone" onClick={() => trackEvent('call_click', { placement: 'header' })} aria-label={`Call Club Forza ${siteConfig.phoneDisplay}`}><Phone size={16} /><span>Call the club</span></a>
            <Link to="/membership" className="button button-small button-primary"><span>Enquire</span><ArrowUpRight size={15} /></Link>
          </div>
          <button ref={menuButton} className="menu-trigger" aria-label="Open navigation menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(true)}><Menu size={22} /></button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.22 }}>
          <div className="mobile-menu-top"><Brand onClick={close} /><button ref={closeButton} className="icon-button" onClick={close} aria-label="Close navigation menu"><X /></button></div>
          <nav aria-label="Mobile navigation" className="mobile-menu-links">
            {links.map((link, i) => <motion.div key={link.to} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : i * 0.045 }}><NavLink to={link.to} end={link.to === '/'} onClick={close}>{link.label}<ArrowUpRight size={19} /></NavLink></motion.div>)}
          </nav>
          <div className="mobile-menu-bottom"><span>DISCIPLINE. FOCUS. RESULTS.</span><a href={`tel:${siteConfig.phoneTel}`} onClick={() => { trackEvent('call_click', { placement: 'mobile_menu' }); close(); }}>CALL {siteConfig.phoneDisplay}</a></div>
        </motion.div>}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main wrap">
        <div className="footer-brand-block"><Brand /><p>Train. Triumph. Transform.</p><p className="footer-note">A place to show up with intent—and keep going.</p></div>
        <div className="footer-col"><span className="eyebrow">EXPLORE</span>{links.slice(1, 5).map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>
        <div className="footer-col"><span className="eyebrow">GET IN TOUCH</span><a href={`tel:${siteConfig.phoneTel}`} onClick={() => trackEvent('call_click', { placement: 'footer' })}>{siteConfig.phoneDisplay}</a><a href={siteConfig.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a><Link to="/contact">{siteConfig.address.lines[2]}</Link></div>
        <div className="footer-address"><span className="eyebrow">FIND THE CLUB</span><p>{siteConfig.address.lines.map(line => <span key={line}>{line}<br /></span>)}</p><a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.mapQuery)}`} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a></div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">FORZA<span>®</span></div>
      <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} Club Forza · Dwarka Sector 17</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><a href="#top">Back to top <ArrowUpRight size={12} /></a></div><span className="footer-social"><a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Club Forza Instagram"><Camera size={17} /></a></span></div>
    </footer>
  );
}

export function FloatingContact() {
  return <a className="floating-contact" href={whatsappUrl("Hi Club Forza, I'm interested in knowing more about your gym at Dwarka Sector 17.")} target="_blank" rel="noreferrer" aria-label="Message Club Forza on WhatsApp" onClick={() => trackEvent('whatsapp_click', { placement: 'floating' })}><span className="whatsapp-glyph" aria-hidden="true">W</span><span>Talk to the team</span><ArrowRight size={16} /></a>;
}

export function PageShell({ children }: { children: ReactNode }) {
  return <><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /><FloatingContact /></>;
}

export function ScrollCue() {
  const reduceMotion = useReducedMotion();
  return <a className="scroll-cue" href="#story" aria-label="Scroll to explore"><span>SCROLL TO EXPLORE</span><motion.i animate={reduceMotion ? {} : { y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><ArrowDown size={17} /></motion.i></a>;
}
