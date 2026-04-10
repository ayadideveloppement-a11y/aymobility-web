import { BrowserRouter, Routes, Route, useLocation } from 'react-router';
import { useEffect, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp';
import { ReassuranceBar } from './components/ui/ReassuranceBar';
import React from 'react';

// Code splitting: Lazy load pages
const Home         = lazy(() => import('./pages/Home'));
const Installation = lazy(() => import('./pages/Installation'));
const Maintenance  = lazy(() => import('./pages/Maintenance'));
const Solaire      = lazy(() => import('./pages/Solaire'));
const Contact      = lazy(() => import('./pages/Contact'));
const About        = lazy(() => import('./pages/About'));
const NotFound     = lazy(() => import('./pages/NotFound'));

// Spinner minimal pendant le chargement lazy
function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#1A5C2A] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

/** Scroll to top on every route change */
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

/** Définition des meta SEO par route */
const PAGE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'AYMOBILITY | Installation & Maintenance Bornes Recharge — Toute la France',
    description: 'Installateur certifié IRVE, disponible sur toute la France. Devis gratuit sous 24h. Installation et maintenance de bornes de recharge pour particuliers et professionnels.',
  },
  '/installation': {
    title: 'Installation Borne Recharge | Certifié IRVE — AYMOBILITY',
    description: 'Installation professionnelle de bornes de recharge électrique certifiée IRVE. Devis gratuit sous 24h. Toute la France.',
  },
  '/maintenance': {
    title: 'Maintenance Bornes Recharge | Contrat SLA 95% Uptime — AYMOBILITY',
    description: 'Contrats de maintenance IRVE avec garantie 95% de disponibilité. Intervention sous 4h. Monitoring 24h/7j. Toute la France.',
  },
  '/solaire': {
    title: 'Panneaux Solaires | Certifié RGE QualiPV — AYMOBILITY',
    description: 'Installation de panneaux solaires certifiée RGE QualiPV. TVA 5,5%, aides État, tarif garanti 20 ans. Étude gratuite à domicile.',
  },
  '/contact': {
    title: 'Contact AYMOBILITY | Devis Gratuit Borne Recharge',
    description: 'Contactez AYMOBILITY pour un devis gratuit sous 24h. Installation et maintenance de bornes de recharge sur toute la France.',
  },
  '/about': {
    title: 'À propos — AYMOBILITY | Installateur Certifié IRVE France',
    description: 'AYMOBILITY, installateur certifié IRVE basé à Lyon, disponible sur toute la France. Installation et maintenance de bornes de recharge depuis 2025.',
  },
};

/** Met à jour title + meta description à chaque changement de page */
function PageSEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = PAGE_SEO[pathname] ?? PAGE_SEO['/'];
    document.title = seo.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (meta) meta.content = seo.description;
  }, [pathname]);
  return null;
}

/** Fade transition wrapper */
function PageTransition({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main
        id="main-content"
        role="main"
        style={isHome ? {} : { paddingTop: 90 }}
      >
        {!isHome && <ReassuranceBar />}
        <Suspense fallback={<PageLoader />}>
          <PageTransition>
            <Routes location={location} key={location.pathname}>
              <Route path="/"             element={<Home />} />
              <Route path="/installation" element={<Installation />} />
              <Route path="/maintenance"  element={<Maintenance />} />
              <Route path="/solaire"      element={<Solaire />} />
              <Route path="/contact"      element={<Contact />} />
              <Route path="/about"        element={<About />} />
              <Route path="*"             element={<NotFound />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollReset />
      <PageSEO />
      <LoadingScreen />
      <Layout />
    </BrowserRouter>
  );
}
