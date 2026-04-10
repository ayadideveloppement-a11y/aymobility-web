import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import React from 'react'

const metrics = [
  { value: 1, suffix: '', label: 'Étude gratuite', sub: 'Un technicien se déplace chez vous' },
  { value: 2, suffix: '', label: 'Devis en 48h',   sub: 'Prix transparent, tout inclus' },
  { value: 3, suffix: '', label: 'Installation sous 7j', sub: 'Par techniciens certifiés IRVE' },
  { value: 4, suffix: '', label: 'SAV réactif',   sub: 'Hotline 24/7, intervention rapide' },
];

/** Displays the step number */
function StepNumber({ value, suffix }: { value: number; suffix: string }) {
  return (
    <span>
      {value}{suffix}
    </span>
  );
}

export function ImpactMetrics() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-12%' });

  return (
    <section id="impact" className="py-32 md:py-44 bg-[#1A5C2A] text-white overflow-hidden relative">
      {/* Dot-grid texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.045]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          className="mb-20 md:mb-24 max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-white/30" />
            <span className="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">Notre processus</span>
          </div>
          <h2
            className="text-[clamp(2.4rem,5.2vw,4.5rem)] font-black tracking-tight leading-[1.06] mb-5"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            Comment{' '}
            <span className="italic">ça marche ?</span>
          </h2>
          <p className="text-base text-white/60 font-light leading-relaxed">
            Un processus simple et efficace pour votre projet de borne de recharge.
          </p>
        </motion.div>

        {/* Metrics — ruled grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/10">
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.15 + i * 0.1, ease: [0.33, 1, 0.68, 1] }}
              className={`pt-8 pb-8 lg:pt-10 lg:pb-10 px-4 sm:px-6 lg:px-8 ${
                /* Mobile 2-col: left column (0,2) gets border-right */
                i % 2 === 0 ? 'border-r border-white/10' : ''
              } ${
                /* Desktop 4-col: override - all except last get border-right */
                i < 3 ? 'lg:border-r lg:border-white/10' : 'lg:border-r-0'
              } ${
                /* Mobile: top row (0,1) gets bottom border */
                i < 2 ? 'border-b border-white/10 lg:border-b-0' : ''
              }`}
            >
              <div
                className="text-[2.8rem] md:text-[3.4rem] lg:text-[4rem] font-black tracking-tight leading-none mb-3"
                style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
              >
                <StepNumber value={m.value} suffix={m.suffix} />
              </div>
              <div className="text-sm font-bold text-white/80 mb-1">{m.label}</div>
              <div className="text-xs text-white/40 font-light">{m.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.3, delay: 0.9, ease: [0.33, 1, 0.68, 1] }}
          className="mt-20 md:mt-28 h-px bg-white/10 origin-left"
        />

        {/* Pull-quote */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-16 text-xl md:text-2xl lg:text-3xl font-light leading-relaxed max-w-3xl"
        >
          Des bornes installées partout en France. Rejoignez nos clients satisfaits et{' '}
          <span
            className="font-black italic"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            rechargez chez vous dès demain.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
