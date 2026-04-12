import { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import React from 'react';
import { siteConfig } from '../../config/site.config';

const NAV_LINKS = [
  { label: 'Accueil',           href: '/' },
  { label: 'Installation IRVE', href: '/installation' },
  { label: 'Maintenance',       href: '/maintenance' },
  { label: 'À propos',          href: '/about' },
  { label: 'Contact',           href: '/contact' },
];

export function Navigation() {
  const [isOpen, setIsOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef                 = useRef<HTMLElement>(null);
  const location                = useLocation();

  // Ferme le menu au changement de route
  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  // Effet scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ferme le menu au clic extérieur
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Bloque le scroll body quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const isActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname === href;

  return (
    <>
      {/* Skip link accessibilité */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#1A5C2A] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:outline-none focus:ring-2 focus:ring-white"
      >
        Aller au contenu principal
      </a>

      <header
        ref={menuRef}
        aria-label="Navigation principale"
        className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${
          scrolled
            ? 'h-14 shadow-md bg-white/95 backdrop-blur-sm'
            : 'h-16 bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-full">

            {/* LOGO */}
            <Link
              to="/"
              aria-label="AYMOBILITY — Accueil"
              className="flex-shrink-0"
              onClick={() => setIsOpen(false)}
            >
              <img
                src="/logo.png"
                alt="AYMOBILITY"
                draggable={false}
                className={`w-auto transition-all duration-300 ${
                  scrolled ? 'h-8 md:h-10' : 'h-10 md:h-12'
                }`}
              />
            </Link>

            {/* LIENS DESKTOP */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Liens principaux">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(href)
                      ? 'text-[#1A5C2A] bg-green-50'
                      : 'text-gray-700 hover:text-[#1A5C2A] hover:bg-gray-50'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* DROITE DESKTOP : Téléphone + CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${siteConfig.phone}`}
                aria-label={`Appeler AYMOBILITY au ${siteConfig.phoneDisplay}`}
                className="flex items-center gap-2 text-sm font-semibold text-[#1A5C2A] border-2 border-[#1A5C2A] px-4 py-2 rounded-full hover:bg-[#1A5C2A] hover:text-white transition-all duration-200"
              >
                <Phone size={15} aria-hidden="true" />
                {siteConfig.phoneDisplay}
              </a>
              <Link
                to="/contact"
                className="bg-[#1A5C2A] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#154d23] transition-colors"
              >
                Devis gratuit
              </Link>
            </div>

            {/* DROITE MOBILE : Icône téléphone + Hamburger */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href={`tel:${siteConfig.phone}`}
                aria-label={`Appeler AYMOBILITY au ${siteConfig.phoneDisplay}`}
                className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[#1A5C2A] text-[#1A5C2A] hover:bg-green-50 transition-colors"
              >
                <Phone size={18} aria-hidden="true" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>

          </div>
        </div>

        {/* MENU MOBILE DÉROULANT */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="md:hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <nav className="flex flex-col px-4 py-3 gap-1" aria-label="Menu mobile">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  to={href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                    isActive(href)
                      ? 'text-[#1A5C2A] bg-green-50 font-semibold'
                      : 'text-gray-800 hover:bg-gray-50'
                  }`}
                >
                  {label}
                </Link>
              ))}

              {/* CTA mobile */}
              <div className="mt-3 pt-3 border-t border-gray-100 flex flex-col gap-2">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center bg-[#1A5C2A] text-white py-3.5 px-4 rounded-full font-semibold text-base hover:bg-[#154d23] transition-colors"
                >
                  Demander un devis gratuit
                </Link>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="w-full text-center py-3.5 px-4 rounded-full font-semibold text-base border-2 border-[#1A5C2A] text-[#1A5C2A] hover:bg-green-50 transition-colors"
                >
                  📞 {siteConfig.phoneDisplay}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
