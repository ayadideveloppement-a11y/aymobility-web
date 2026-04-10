import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router';
import { Home, Building2, Building, Store, Factory, MapPin, ArrowRight } from 'lucide-react';
import React from 'react';

const sectors = [
  {
    icon: Home,
    label: 'Maison individuelle',
    sub: 'Particuliers',
    description: 'Rechargez votre véhicule directement chez vous, en toute simplicité.',
    bg: '#1A5C2A',
    text: '#fff',
    iconBg: 'rgba(255,255,255,0.15)',
  },
  {
    icon: Building2,
    label: 'Entreprise',
    sub: 'Professionnels',
    description: 'Solutions de recharge adaptées à vos flottes et collaborateurs.',
    bg: '#F0F7F2',
    text: '#111714',
    iconBg: '#1A5C2A',
    iconColor: '#fff',
  },
  {
    icon: Building,
    label: 'Copropriété',
    sub: 'Immeubles',
    description: 'Infrastructure collective pour résidences et parkings partagés.',
    bg: '#111714',
    text: '#fff',
    iconBg: 'rgba(255,255,255,0.1)',
  },
  {
    icon: Store,
    label: 'Commerce',
    sub: 'Retail & Hôtels',
    description: 'Proposez la recharge comme service à valeur ajoutée.',
    bg: '#227337',
    text: '#fff',
    iconBg: 'rgba(255,255,255,0.15)',
  },
  {
    icon: Factory,
    label: 'Industrie',
    sub: 'Sites logistiques',
    description: 'Bornes haute puissance pour vos besoins industriels.',
    bg: '#F97316',
    text: '#fff',
    iconBg: 'rgba(255,255,255,0.2)',
  },
  {
    icon: MapPin,
    label: 'Collectivité',
    sub: 'Espaces publics',
    description: 'Infrastructures de recharge pour vos administrés.',
    bg: '#E8F5EC',
    text: '#111714',
    iconBg: '#1A5C2A',
    iconColor: '#fff',
  },
];

export function ImageGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section id="sectors" className="py-24 md:py-32 bg-white overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#1A5C2A]" />
            <span className="text-[10px] font-bold text-[#1A5C2A] uppercase tracking-[0.2em]">
              Nos secteurs d'intervention
            </span>
            <span className="h-px w-8 bg-[#1A5C2A]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[clamp(2rem,4.5vw,3.5rem)] font-black text-[#111714] tracking-tight leading-[1.1] mb-5"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            Une solution pour{' '}
            <span className="text-[#1A5C2A]">chaque besoin</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg text-gray-500 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Que vous soyez particulier, professionnel ou collectivité, nous installons
            et entretenons vos bornes de recharge partout en France.
          </motion.p>
        </div>

        {/* Grid of sectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {sectors.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.08, ease: [0.33, 1, 0.68, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: [0.33, 1, 0.68, 1] } }}
                className="group relative rounded-2xl p-6 md:p-7 min-h-[200px] flex flex-col justify-between overflow-hidden cursor-default"
                style={{ backgroundColor: s.bg, color: s.text }}
              >
                {/* Decorative gradient */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: s.text === '#fff'
                      ? 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)'
                      : 'linear-gradient(135deg, rgba(26,92,42,0.08) 0%, transparent 50%)',
                  }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: s.iconBg }}
                  >
                    <Icon
                      className="w-6 h-6"
                      style={{ color: s.iconColor || s.text }}
                    />
                  </div>

                  {/* Label & Sub */}
                  <div className="mb-3">
                    <h3
                      className="text-lg md:text-xl font-bold mb-0.5"
                      style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
                    >
                      {s.label}
                    </h3>
                    <span className="text-xs font-medium opacity-60">{s.sub}</span>
                  </div>
                </div>

                {/* Description */}
                <p
                  className="relative z-10 text-sm leading-relaxed opacity-80"
                  style={{ color: s.text }}
                >
                  {s.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* ── Mosaïque photos ────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-8 md:mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {[
            { src: '/img/lifestyle.jpg',            alt: 'Femme branchant son véhicule électrique à la borne de recharge de sa maison',            label: 'Résidentiel' },
            { src: '/img/cta-borne.jpg',            alt: 'Main connectant un câble à une borne de recharge murale Zaptec',                          label: 'Maison' },
            { src: '/img/installation-parking.jpg', alt: 'Rangée de bornes de recharge rapide pour parking professionnel',                           label: 'Entreprise' },
            { src: '/img/installation-maison.jpg',  alt: 'Borne de recharge murale installée sur un mur de briques d\'une maison individuelle',      label: 'Copropriété' },
          ].map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.08 }}
              className="relative rounded-xl overflow-hidden"
              style={{ height: 'clamp(120px, 18vw, 200px)' }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(27,94,56,0.65) 0%, transparent 55%)' }} />
              <span className="absolute bottom-2.5 left-3 text-white text-[9px] md:text-[10px] font-bold uppercase tracking-[0.12em]">
                {photo.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 md:mt-16 text-center"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 bg-[#111714] text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#1A5C2A] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#1A5C2A]/20"
          >
            Discuter de votre projet
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
