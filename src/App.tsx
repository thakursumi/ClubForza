import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PageShell } from './components/SiteChrome';
import { Home } from './pages/Home';

const { AboutPage, ProgramsPage, MembershipPage, GalleryPage, ContactPage, PrivacyPage, TermsPage, NotFoundPage } = {
  AboutPage: lazy(() => import('./pages/InnerPages').then(module => ({ default: module.AboutPage }))),
  ProgramsPage: lazy(() => import('./pages/InnerPages').then(module => ({ default: module.ProgramsPage }))),
  MembershipPage: lazy(() => import('./pages/InnerPages').then(module => ({ default: module.MembershipPage }))),
  GalleryPage: lazy(() => import('./pages/InnerPages').then(module => ({ default: module.GalleryPage }))),
  ContactPage: lazy(() => import('./pages/InnerPages').then(module => ({ default: module.ContactPage }))),
  PrivacyPage: lazy(() => import('./pages/InnerPages').then(module => ({ default: module.PrivacyPage }))),
  TermsPage: lazy(() => import('./pages/InnerPages').then(module => ({ default: module.TermsPage }))),
  NotFoundPage: lazy(() => import('./pages/InnerPages').then(module => ({ default: module.NotFoundPage }))),
};

function RouteContent() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  return <PageShell><AnimatePresence mode="wait" initial={false}><motion.div key={location.pathname} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? {} : { opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.18 }}><Suspense fallback={<div className="page-loading" aria-label="Loading page"><span /></div>}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/programs" element={<ProgramsPage/>}/><Route path="/membership" element={<MembershipPage/>}/><Route path="/gallery" element={<GalleryPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/privacy" element={<PrivacyPage/>}/><Route path="/terms" element={<TermsPage/>}/><Route path="*" element={<NotFoundPage/>}/></Routes></Suspense></motion.div></AnimatePresence></PageShell>;
}

export default function App() {
  return <HelmetProvider><BrowserRouter><RouteContent/></BrowserRouter></HelmetProvider>;
}
