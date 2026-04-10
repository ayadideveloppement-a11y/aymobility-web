import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import React from 'react';
import { WaveUnderline } from './ui/WaveUnderline';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section
      ref={containerRef}
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{ minHeight: '85vh' }}
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: imgY }}
      >
        <img
          src="/img/hero.jpg"
          alt="Technicien AYMOBILITY connectant une borne de recharge murale sur une maison individuelle"
          style={{
            width: '100%',
            height: '110%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
            display: 'block',
            marginTop: '-5%',
          }}
        />
      </motion.div>

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(27,94,56,0.75) 0%, rgba(27,94,56,0.45) 60%, rgba(0,0,0,0.3) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        className="relative w-full max-w-4xl mx-auto px-6 md:px-10 py-24 md:py-32 text-center"
        style={{ zIndex: 2 }}
      >
        {/* Kicker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.33, 1, 0.68, 1] }}
          className="inline-flex items-center gap-2.5 mb-6 justify-center"
        >
          <span
            className="w-2 h-2 rounded-full bg-white"
            style={{ animation: 'pulse 2s infinite', opacity: 0.8 }}
          />
          <span
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            Bornes de recharge
          </span>
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-3">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.33, 1, 0.68, 1] }}
            className="text-[clamp(2.2rem,6vw,4.5rem)] font-black tracking-[-0.03em] leading-[1.05] text-white"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            Installation et maintenance
          </motion.h1>
        </div>

        <div className="overflow-hidden mb-3">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
            className="text-[clamp(2.2rem,6vw,4.5rem)] font-black tracking-[-0.03em] leading-[1.05] text-white"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            de bornes de recharge
          </motion.h1>
        </div>

        <div className="overflow-visible mb-8 md:mb-10">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.52, ease: [0.33, 1, 0.68, 1] }}
            className="text-[clamp(2.2rem,6vw,4.5rem)] font-black tracking-[-0.03em] leading-[1.05] text-white"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            partout en <WaveUnderline color="#FFFFFF">France</WaveUnderline>
          </motion.h1>
        </div>

        {/* Sub + buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.33, 1, 0.68, 1] }}
          className="flex flex-col items-center gap-8"
        >
          <p
            className="text-base md:text-lg font-light leading-relaxed max-w-[540px] mx-auto"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            AYMOBILITY accompagne les particuliers, entreprises et copropriétés
            dans leurs projets de mobilité électrique.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
            <Link
              to="/installation"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: '#1B5E38',
                color: '#FFFFFF',
                border: '2px solid #1B5E38',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = '#154D2E';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = '#154D2E';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = '#1B5E38';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = '#1B5E38';
              }}
            >
              Demander un devis installation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/maintenance#formulaire-maintenance"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: 'transparent',
                color: '#FFFFFF',
                border: '2px solid rgba(255,255,255,0.8)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.15)';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = '#FFFFFF';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.8)';
              }}
            >
              Contrat maintenance
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
