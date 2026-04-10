import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import React from 'react';
import { siteConfig } from '../../config/site.config';

const navLinks = [
  { label: 'Accueil',           path: '/',             exact: true },
  { label: 'Installation IRVE', path: '/installation', exact: false },
  { label: 'Maintenance',       path: '/maintenance',  exact: false },
  { label: 'Contact',           path: '/contact',      exact: false },
];

const EASE = 'cubic-bezier(0.4,0,0.2,1)';
const TRANSITION = `all 0.35s ${EASE}`;

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // ScrollReset in App.tsx scrolls to top on route change — mirror that here
  useEffect(() => { setScrolled(false); }, [location.pathname]);

  // ── Three visual states ──────────────────────────────────────────
  const isPill     = scrolled;                   // green pill — any page, scrolled
  const isTopHome  = !scrolled && isHome;        // transparent, white text
  const isTopInner = !scrolled && !isHome;       // white opaque, dark text

  const isActive = (path: string, exact: boolean) =>
    exact ? location.pathname === path : location.pathname === path;

  // ── Wrapper nav styles ───────────────────────────────────────────
  // Always fixed full-width. For transparent states, pointer-events:none
  // lets clicks pass through to content behind it.
  // For white opaque state, pointer-events:auto to capture clicks.
  const wrapperStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    background: isTopInner ? '#ffffff' : 'transparent',
    borderBottom: isTopInner ? '1px solid #E2E8E4' : '1px solid transparent',
    pointerEvents: isTopInner ? 'auto' : 'none',
    transition: TRANSITION,
  };

  // ── Inner div styles ─────────────────────────────────────────────
  // Morphs between full-width (top states) and centered pill (scrolled)
  const innerStyle: React.CSSProperties = {
    pointerEvents: 'auto',
    display: 'flex',
    alignItems: 'center',
    gap: isPill ? 4 : 8,
    width: isPill ? 'calc(100% - 48px)' : '100%',
    maxWidth: isPill ? 820 : 1200,
    margin: isPill ? '16px auto 0' : '0 auto',
    padding: isPill ? '7px 7px 7px 16px' : `22px clamp(16px, 5vw, 40px)`,
    background: isPill ? '#1B5E38' : 'transparent',
    borderRadius: isPill ? 100 : 0,
    boxShadow: isPill ? '0 8px 32px rgba(27,94,56,0.3)' : 'none',
    transition: TRANSITION,
  };

  // ── Logo img styles ──────────────────────────────────────────────
  const logoStyle: React.CSSProperties = {
    height: isPill ? 28 : 38,
    width: isPill ? 36 : 'auto',
    objectFit: 'contain',
    display: 'block',
    padding: isPill ? 5 : 0,
    background: isPill ? '#ffffff' : 'transparent',
    borderRadius: isPill ? '50%' : 0,
    transition: TRANSITION,
  };

  // ── Link style per item ──────────────────────────────────────────
  const getLinkStyle = (path: string, exact: boolean): React.CSSProperties => {
    const active = isActive(path, exact);
    let color: string;
    let background: string;

    if (isTopInner) {
      color      = active ? '#1B5E38' : '#1A1A1A';
      background = active ? '#E8F5EE' : 'transparent';
    } else {
      // isTopHome or isPill — white palette
      color      = active ? '#FFFFFF' : 'rgba(255,255,255,0.88)';
      background = active ? 'rgba(255,255,255,0.20)' : 'transparent';
    }

    return {
      fontSize: isPill ? 13 : 14,
      fontWeight: 500,
      textDecoration: 'none',
      padding: isPill ? '7px 11px' : '7px 13px',
      borderRadius: 100,
      whiteSpace: 'nowrap',
      color,
      background,
      transition: 'background 0.2s, color 0.2s',
    };
  };

  // ── CTA styles ───────────────────────────────────────────────────
  const ctaStyle: React.CSSProperties = {
    flexShrink: 0,
    fontSize: 13,
    fontWeight: 700,
    textDecoration: 'none',
    padding: '9px 18px',
    borderRadius: 100,
    whiteSpace: 'nowrap',
    transition: TRANSITION,
    ...(isPill
      ? { color: '#1B5E38', background: '#FFFFFF', border: 'none' }
      : isTopInner
      ? { color: '#1B5E38', background: 'transparent', border: '1.5px solid #1B5E38' }
      : { color: '#FFFFFF',  background: 'transparent', border: '1.5px solid rgba(255,255,255,0.75)' }
    ),
  };

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#1B5E38] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:outline-none focus:ring-2 focus:ring-white"
      >
        Aller au contenu principal
      </a>

      <nav aria-label="Navigation principale" style={wrapperStyle}>
        <div style={innerStyle}>

          {/* Logo */}
          <Link
            to="/"
            aria-label="AYMOBILITY — Accueil"
            style={{ flexShrink: 0, display: 'flex', alignItems: 'center', textDecoration: 'none' }}
          >
            <img src="/logo.png" alt="AYMOBILITY" draggable={false} style={logoStyle} />
          </Link>

          {/* Links — hidden on mobile */}
          <div
            className="hidden md:flex"
            style={{ alignItems: 'center', gap: 2, flex: 1, padding: '0 8px' }}
          >
            {navLinks.map(({ label, path, exact }) => {
              const active = isActive(path, exact);
              return (
                <Link
                  key={path}
                  to={path}
                  style={getLinkStyle(path, exact)}
                  onMouseEnter={e => {
                    if (!active) {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.background = isTopInner ? '#E8F5EE' : 'rgba(255,255,255,0.15)';
                      el.style.color      = isTopInner ? '#1B5E38' : '#FFFFFF';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.background = 'transparent';
                      el.style.color      = isTopInner ? '#1A1A1A' : 'rgba(255,255,255,0.88)';
                    }
                  }}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Mobile spacer */}
          <div className="flex-1 md:hidden" />

          {/* CTA — phone number */}
          <a
            href={`tel:${siteConfig.phone}`}
            aria-label={`Appeler AYMOBILITY au ${siteConfig.phoneDisplay}`}
            style={ctaStyle}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = isPill ? '#F0FAF4' : isTopInner ? '#E8F5EE' : 'rgba(255,255,255,0.15)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = isPill ? '#FFFFFF' : 'transparent';
            }}
          >
            {siteConfig.phoneDisplay}
          </a>

        </div>
      </nav>
    </>
  );
}
