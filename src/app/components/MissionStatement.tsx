import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router';
import React from 'react'

const words = [
  { text: 'Votre projet',   color: '#111714', italic: false },
  { text: 'de mobilité',    color: '#111714', italic: false },
  { text: 'électrique',     color: '#1A5C2A', italic: false },
  { text: 'clé en main.',   color: '#111714', italic: false },
];

export function MissionStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-16%' });

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const quoteY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={ref} className="relative py-32 md:py-44 bg-white overflow-hidden">
      {/* Oversized decorative quote — style merged into one prop to fix TS error */}
      <motion.div
        aria-hidden
        className="absolute -top-4 -left-6 select-none pointer-events-none text-[180px] sm:text-[280px] md:text-[360px] font-black leading-none"
        style={{
          fontFamily: 'Bricolage Grotesque, sans-serif',
          color: 'rgba(26,92,42,0.032)',
          y: quoteY,
        }}
      >
        "
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="h-px w-8 bg-[#1A5C2A]" />
          <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-[0.18em]">
            Nos services
          </span>
        </motion.div>

        {/* Word-by-word clip reveal
            — pb-3 on the h2 and py-1 on each span give the descenders / italic
              glyphs room so clipPath doesn't shave the bottom of letters like "station" */}
        <h2
          className="text-[clamp(2.4rem,5.8vw,5rem)] font-black tracking-tight leading-[1.08] mb-14 pb-3"
          style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="inline-block mr-4 py-1"
              style={{ overflow: 'visible' }}  // parent must not clip the child
            >
              <motion.span
                initial={{ opacity: 0, y: 32, clipPath: 'inset(0 0 100% 0)' }}
                animate={isInView ? { opacity: 1, y: 0, clipPath: 'inset(0 0 -20% 0)' } : {}}
                transition={{ duration: 0.6, delay: 0.08 + i * 0.11, ease: [0.33, 1, 0.68, 1] }}
                className="inline-block"
                style={{ color: word.color, fontStyle: word.italic ? 'italic' : 'normal' }}
              >
                {word.text}
              </motion.span>
            </span>
          ))}
        </h2>

        {/* Two-column body copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.33, 1, 0.68, 1] }}
          className="border-t border-gray-100 pt-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
        >
          <Link to="/installation" className="group block p-6 bg-[#F8FAF8] rounded-2xl border border-[#1A5C2A]/6 hover:border-[#1A5C2A]/20 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-black text-[#111714] group-hover:text-[#1A5C2A] transition-colors" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>Installation IRVE</h3>
              <span className="text-xs font-bold text-[#F97316] bg-[#F97316]/10 px-2 py-1 rounded-full">Dès 1 200€</span>
            </div>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              Rechargez chez vous dès demain. Devis gratuit, installation sous 7 jours par techniciens certifiés.
            </p>
          </Link>
          <Link to="/maintenance" className="group block p-6 bg-[#F8FAF8] rounded-2xl border border-[#1A5C2A]/6 hover:border-[#1A5C2A]/20 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-black text-[#111714] group-hover:text-[#1A5C2A] transition-colors" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>Maintenance</h3>
              <span className="text-xs font-bold text-[#1A5C2A] bg-[#1A5C2A]/10 px-2 py-1 rounded-full">24/7</span>
            </div>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              Zéro panne, zéro souci. Contrats sur mesure avec intervention sous 4h garantie.
            </p>
          </Link>
          <Link to="/solaire" className="group block p-6 bg-[#F8FAF8] rounded-2xl border border-[#1A5C2A]/6 hover:border-[#1A5C2A]/20 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-black text-[#111714] group-hover:text-[#1A5C2A] transition-colors" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>Panneaux solaires</h3>
              <span className="text-xs font-bold text-[#F97316] bg-[#F97316]/10 px-2 py-1 rounded-full">TVA 5,5%</span>
            </div>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              Rechargez gratuitement avec l'énergie du soleil. Jusqu'à 1 500€/an d'économies.
            </p>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
