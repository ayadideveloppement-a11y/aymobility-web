import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { Zap, Clock, Activity, FileText, BadgeCheck, ArrowRight } from 'lucide-react';
import React from 'react';
import { siteConfig } from '../../config/site.config';

const promiseIcons = [Activity, Clock, Zap, FileText];
const promiseDescriptions = [
  'Vos bornes restent opérationnelles grâce à notre supervision continue et nos contrats de maintenance préventive.',
  'En cas de panne, nos techniciens sont mobilisés en moins de 4 heures pour vous remettre en service rapidement.',
  "Nous surveillons votre infrastructure 24h/24 et 7j/7 pour anticiper toute défaillance avant qu'elle se produise.",
  'Obtenez une réponse chiffrée sous 24 heures, sans engagement. Étude technique incluse.',
];

export default function About() {
  const missionRef    = useRef<HTMLDivElement>(null);
  const promisesRef   = useRef<HTMLDivElement>(null);
  const certifRef     = useRef<HTMLDivElement>(null);
  const zoneRef       = useRef<HTMLDivElement>(null);

  const missionInView  = useInView(missionRef,  { once: true, margin: '-10%' });
  const promisesInView = useInView(promisesRef, { once: true, margin: '-10%' });
  const certifInView   = useInView(certifRef,   { once: true, margin: '-10%' });
  const zoneInView     = useInView(zoneRef,     { once: true, margin: '-10%' });

  return (
    <div className="min-h-screen bg-white">

      {/* ── SECTION 1 — Hero ──────────────────────────────────────── */}
      <div className="pt-28 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-[#1A5C2A]" />
              <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Qui sommes-nous</span>
            </div>

            <h1
              className="text-[clamp(2.4rem,6vw,5rem)] font-black text-[#111714] tracking-tight leading-[1.06] mb-6 max-w-3xl"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              Basée à {siteConfig.basedIn}.<br />
              <span className="text-[#1A5C2A]">Disponible sur toute la France.</span>
            </h1>

            <p className="text-lg text-gray-500 font-light leading-relaxed max-w-2xl mb-10">
              AYMOBILITY accompagne les particuliers, entreprises et collectivités dans
              l'installation et la maintenance de bornes de recharge électrique.
            </p>

            {/* Pills */}
            <div className="flex flex-wrap gap-3">
              {['Depuis 2025', 'Certifié IRVE', 'Toute la France'].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 bg-[#F0F7F2] text-[#1A5C2A] text-sm font-bold px-4 py-2 rounded-full"
                >
                  <span className="text-[#1A5C2A]">✓</span>
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── SECTION 2 — Notre mission ─────────────────────────────── */}
      <div className="bg-[#F8FAF8] py-20" ref={missionRef}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={missionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-8 bg-[#1A5C2A]" />
                <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Notre mission</span>
              </div>
              <h2
                className="text-3xl md:text-4xl font-black text-[#111714] mb-6 leading-tight"
                style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
              >
                Un service complet, de l'installation à la supervision
              </h2>
              <p className="text-gray-500 font-light leading-relaxed text-base">
                AYMOBILITY est née d'un constat simple : les bornes de recharge s'installent
                partout en France, mais leur maintenance reste souvent négligée. Nous proposons
                un service complet, de l'installation à la supervision, pour garantir que votre
                infrastructure fonctionne en permanence.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ['IRVE', 'Certifié'],
                ['Lyon', 'Notre base'],
                ['24h', 'Délai devis'],
                ['24/7', 'Monitoring'],
              ].map(([val, lbl]) => (
                <div key={lbl} className="bg-white rounded-2xl p-7 border border-[#1A5C2A]/8 shadow-sm">
                  <div
                    className="text-3xl font-black text-[#1A5C2A] mb-1"
                    style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
                  >
                    {val}
                  </div>
                  <div className="text-sm text-gray-500 font-medium">{lbl}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── SECTION 3 — Nos engagements ───────────────────────────── */}
      <div className="py-20 bg-white" ref={promisesRef}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={promisesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#1A5C2A]" />
              <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Nos engagements</span>
              <span className="h-px w-8 bg-[#1A5C2A]" />
            </div>
            <h2
              className="text-3xl md:text-4xl font-black text-[#111714]"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              Ce que nous garantissons
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.promises.map((promise, i) => {
              const Icon = promiseIcons[i];
              return (
                <motion.div
                  key={promise}
                  initial={{ opacity: 0, y: 30 }}
                  animate={promisesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className="bg-[#F8FAF8] rounded-3xl p-7 border border-[#1A5C2A]/8 hover:border-[#1A5C2A]/20 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#1A5C2A] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div
                    className="text-lg font-black text-[#111714] mb-2"
                    style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
                  >
                    {promise}
                  </div>
                  <p className="text-sm text-gray-500 font-light leading-relaxed">
                    {promiseDescriptions[i]}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── SECTION 4 — Certification ─────────────────────────────── */}
      <div className="py-20 bg-[#1A5C2A]" ref={certifRef}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={certifInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            {/* Badge */}
            <div className="flex justify-center md:justify-start">
              <div className="relative w-56 h-56 md:w-64 md:h-64 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-white/10 animate-pulse" />
                <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full bg-white flex flex-col items-center justify-center text-center px-6 shadow-2xl">
                  <BadgeCheck className="w-10 h-10 text-[#1A5C2A] mb-2" />
                  <div
                    className="text-xs font-black text-[#1A5C2A] uppercase tracking-wider leading-tight"
                    style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
                  >
                    Installateur
                    <br />certifié
                    <br />
                    <span className="text-base">IRVE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Texte */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-white/40" />
                <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Certification</span>
              </div>
              <h2
                className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight"
                style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
              >
                {siteConfig.certification}
              </h2>
              <p className="text-white/75 font-light leading-relaxed text-base">
                La certification IRVE est obligatoire pour toute installation de borne de
                recharge de plus de 3,7 kW. Elle garantit la conformité, la sécurité et
                l'éligibilité aux aides financières comme la prime ADVENIR.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── SECTION 5 — Zone d'intervention ──────────────────────── */}
      <div className="py-20 bg-[#F8FAF8]" ref={zoneRef}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={zoneInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-[#1A5C2A]" />
              <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Zone d'intervention</span>
            </div>
            <h2
              className="text-3xl md:text-4xl font-black text-[#111714] mb-5 leading-tight"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              {siteConfig.zoneLabel}
            </h2>
            <p className="text-gray-500 font-light leading-relaxed text-base">
              Basée à {siteConfig.basedIn}, AYMOBILITY intervient sur toute la France pour
              l'installation et la maintenance de bornes de recharge électrique. Contactez-nous
              pour étudier votre projet, où que vous soyez.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── SECTION 6 — CTA final ─────────────────────────────────── */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-black text-[#111714] mb-6"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              Parlons de votre projet.
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#1A5C2A] text-white px-9 py-4 rounded-full font-bold text-sm hover:bg-[#227337] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#1A5C2A]/25"
            >
              Demander un devis gratuit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>

    </div>
  );
}
