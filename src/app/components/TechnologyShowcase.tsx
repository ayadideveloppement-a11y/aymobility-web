import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Cpu, Shield, Wifi, Battery } from 'lucide-react';
import React from 'react';

const technologies = [
  {
    icon: Cpu,
    title: 'Particuliers',
    description: 'Installation de bornes de recharge à domicile pour maison individuelle ou garage privatif. Profitez des aides de l\'État.',
    accent: '#1A5C2A',
  },
  {
    icon: Shield,
    title: 'Entreprises',
    description: 'Solutions de recharge pour flottes professionnelles, parkings d\'entreprise et sites industriels.',
    accent: '#F97316',
  },
  {
    icon: Wifi,
    title: 'Copropriétés',
    description: 'Accompagnement complet pour les projets de bornes de recharge en copropriété, de l\'étude au déploiement.',
    accent: '#3B82F6',
  },
  {
    icon: Battery,
    title: 'Collectivités',
    description: 'Infrastructure de recharge pour parkings publics, voirie et équipements municipaux.',
    accent: '#1A5C2A',
  },
];

export function TechnologyShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-12%' });

  return (
    <section id="technology" className="py-28 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Header */}
        <div ref={ref} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-[#1A5C2A]" />
              <span className="text-[10px] font-bold text-[#1A5C2A] uppercase tracking-[0.2em]">Nos cibles</span>
            </div>
            <h2
              className="text-[clamp(2.2rem,4.8vw,4.2rem)] font-black text-[#111714] tracking-tight leading-[1.06]"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              À qui{' '}
              <span className=" text-[#1A5C2A]">s'adresse</span>
              <br />
              AYMOBILITY ?
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.33, 1, 0.68, 1] }}
            className="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-xs"
          >
            Des solutions adaptées à chaque besoin, particulier comme professionnel.
          </motion.p>
        </div>

        {/* 2 × 2 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {technologies.map((tech, i) => {
            const Icon = tech.icon;
            const cardRef = useRef<HTMLDivElement>(null);
            const cardInView = useInView(cardRef, { once: true, margin: '-10%' });

            return (
              <motion.div
                key={i}
                ref={cardRef}
                initial={{ opacity: 0, y: 36 }}
                animate={cardInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.33, 1, 0.68, 1] }}
                className="group bg-[#F8FAF8] border border-[#1A5C2A]/6 p-8 md:p-10 rounded-3xl hover:bg-white hover:border-[#1A5C2A]/18 hover:shadow-xl hover:shadow-[#1A5C2A]/6 transition-all duration-500 hover:-translate-y-1 cursor-default"
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-7 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${tech.accent}12` }}
                >
                  <Icon className="w-7 h-7" style={{ color: tech.accent }} />
                </div>

                <h3
                  className="text-lg md:text-xl font-black text-[#111714] mb-3 tracking-tight"
                  style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
                >
                  {tech.title}
                </h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  {tech.description}
                </p>

                {/* Hover accent line */}
                <div
                  className="mt-7 h-0.5 w-0 group-hover:w-10 rounded-full transition-all duration-500"
                  style={{ backgroundColor: tech.accent }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
