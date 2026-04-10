// TODO: Remplacer par de vrais avis Google une fois collectés
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import React from 'react';

const reviews = [
  {
    initials: 'PD',
    type: 'Entreprise',
    stars: 5,
    text: "Installation rapide et soignée dans notre parking entreprise. L'équipe a géré toutes les démarches administratives, je recommande.",
    color: '#1A5C2A',
  },
  {
    initials: 'ML',
    type: 'Copropriété',
    stars: 5,
    text: "Nous avons équipé notre résidence de plusieurs bornes. Le suivi projet a été excellent du premier contact jusqu'à la mise en service.",
    color: '#227337',
  },
  {
    initials: 'SR',
    type: 'Particulier',
    stars: 5,
    text: "Devis reçu rapidement, rendez-vous fixé sous une semaine. Installation propre et bien expliquée. Je recharge ma voiture chaque nuit sans problème.",
    color: '#1A5C2A',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Note : ${count} sur 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#F97316]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Reviews() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section className="py-20 md:py-28 bg-[#F8FAF8]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#1A5C2A]" />
            <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Ils nous font confiance</span>
            <span className="h-px w-8 bg-[#1A5C2A]" />
          </div>
          <h2
            className="text-3xl md:text-4xl font-black text-[#111714]"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            Ce que disent nos clients
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-[#1A5C2A]/8 hover:shadow-lg transition-all duration-300"
            >
              {/* Guillemets décoratifs */}
              <svg className="w-8 h-8 text-[#1A5C2A]/20 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <p className="text-gray-600 font-light leading-relaxed text-sm mb-6">
                &ldquo;{r.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                {/* Avatar initiales */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-black"
                  style={{ backgroundColor: r.color }}
                >
                  {r.initials}
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{r.type}</div>
                  <Stars count={r.stars} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
