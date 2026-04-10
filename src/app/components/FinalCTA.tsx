import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import React from 'react';
import { siteConfig } from '../../config/site.config';


export function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-12%' });

  return (
    <section id="contact" className="relative py-32 md:py-44 bg-white overflow-hidden">
      {/* Green bloom — top right */}
      <div
        className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 100% 0%, rgba(26,92,42,0.07) 0%, transparent 65%)' }}
      />
      {/* Bottom left accent */}
      <div
        className="absolute bottom-0 left-0 w-48 h-48 md:w-80 md:h-80 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 0% 100%, rgba(26,92,42,0.04) 0%, transparent 70%)' }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">

        {/* Hero headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
          className="mb-14 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-[#1A5C2A]" />
            <span className="text-[10px] font-bold text-[#1A5C2A] uppercase tracking-[0.2em]">
              Passez à l'action
            </span>
          </div>

          <h2
            className="text-[clamp(2.6rem,6.5vw,5.5rem)] font-black text-[#111714] tracking-tight leading-[1.04] mb-7 max-w-2xl"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            Prêt à{' '}
            <span className=" text-[#1A5C2A]">passer</span>
            <br />
            à l'électrique ?
          </h2>

          <p className="text-base md:text-lg text-gray-500 font-light max-w-lg leading-relaxed mb-10">
            Devis gratuit sous 48h, installation sous 7 jours. Profitez du crédit d'impôt et des aides ADVENIR avant qu'il ne soit trop tard.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-[#1A5C2A] text-white px-9 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-[#227337] transition-colors shadow-lg shadow-[#1A5C2A]/20"
              >
                Demander un devis
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-[#1A5C2A] font-bold text-sm hover:gap-4 transition-all duration-200 px-2 py-4"
            >
              Être rappelé <span className="text-base">→</span>
            </Link>
          </div>
        </motion.div>

        {/* Trust indicators strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap gap-6 mb-16 pb-16 border-b border-gray-100"
        >
          {[
            'Installateur certifié IRVE & RGE',
            'Intervention sous 7 jours',
            'Garantie 2 ans minimum',
            'Éligible aides & crédit d\'impôt',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2.5 text-sm text-gray-500 font-medium">
              <span className="w-5 h-5 rounded-full bg-[#F0F7F2] flex items-center justify-center flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1A5C2A]" />
              </span>
              {item}
            </div>
          ))}
        </motion.div>

        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {[
            { icon: Mail,   label: 'Email',     value: siteConfig.email,        sub: 'Réponse sous 24h',   href: `mailto:${siteConfig.email}` },
            { icon: Phone,  label: 'Téléphone', value: siteConfig.phoneDisplay, sub: 'Lun–Ven 9h–18h',     href: `tel:${siteConfig.phone}` },
            { icon: MapPin, label: 'Zone',      value: siteConfig.zoneLabel,    sub: 'Métropole & DOM-TOM', href: undefined },
          ].map(({ icon: Icon, label, value, sub, href }) => (
            <div
              key={label}
              className="flex items-center gap-4 bg-[#F8FAF8] rounded-2xl p-5 border border-[#1A5C2A]/6"
            >
              <div className="w-11 h-11 bg-[#F0F7F2] rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-[#1A5C2A]" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{label}</div>
                {href ? (
                  <a href={href} className="text-sm font-bold text-[#111714] hover:text-[#1A5C2A] transition-colors block">{value}</a>
                ) : (
                  <div className="text-sm font-bold text-[#111714]">{value}</div>
                )}
                <div className="text-xs text-gray-400 font-light mt-0.5">{sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
