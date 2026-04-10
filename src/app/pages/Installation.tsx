import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Zap, Home, Building2, Users, CheckCircle, Award, Shield, Clock, Euro, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router';
import React from 'react';

const services = [
  {
    icon: CheckCircle,
    title: 'Étude gratuite à domicile',
    description: 'Un technicien se déplace chez vous pour analyser votre installation et définir la solution idéale. Devis détaillé sous 48h.',
    features: ['Visite technique gratuite', 'Diagnostic installation', 'Choix emplacement optimal', 'Devis transparent'],
    accent: '#1A5C2A',
  },
  {
    icon: Zap,
    title: 'Borne sur mesure',
    description: 'Nous sélectionnons la borne parfaite selon votre véhicule, vos habitudes et votre budget. Toutes marques premium.',
    features: ['Wallbox, Schneider, ABB...', '7kW à 22kW au choix', 'Connectée ou simple', 'Garantie 2 à 5 ans'],
    accent: '#227337',
  },
  {
    icon: Building2,
    title: 'Tout inclus',
    description: 'Fourniture complète du matériel : borne, câblage, protections, et tous les accessoires nécessaires.',
    features: ['Bornes certifiées CE', 'Câblage & protections', 'Livraison incluse', 'Stock immédiat'],
    accent: '#1A5C2A',
  },
  {
    icon: BadgeCheck,
    title: 'Installation certifiée IRVE',
    description: 'Pose soignée par nos techniciens certifiés IRVE. Conformité totale aux normes et éligibilité aux aides.',
    features: ['Techniciens certifiés IRVE', 'Normes NF C 15-100', 'Installation propre', 'Attestation de conformité'],
    accent: '#227337',
  },
  {
    icon: Zap,
    title: 'Mise en service immédiate',
    description: 'Votre borne fonctionne dès la fin de l\'installation. Formation complète à l\'utilisation incluse.',
    features: ['Configuration optimisée', 'Tests de charge réels', 'Formation utilisateur', 'App & documentation'],
    accent: '#1A5C2A',
  },
];

const types = [
  {
    icon: Home,
    title: 'Maison individuelle',
    description: 'Rechargez chaque nuit pendant votre sommeil. Installation rapide en garage ou sur parking. Éligible au crédit d\'impôt.',
    cta: 'Devis gratuit maison',
    highlight: 'À partir de 1 200€',
  },
  {
    icon: Building2,
    title: 'Entreprise',
    description: 'Équipez votre parking pour vos collaborateurs et visiteurs. Déductible des charges, subventions ADVENIR disponibles.',
    cta: 'Devis gratuit entreprise',
    highlight: 'Jusqu\'à 50% d\'aides',
  },
  {
    icon: Users,
    title: 'Copropriété',
    description: 'Solution individuelle ou collective, nous gérons la complexité administrative et technique pour vous.',
    cta: 'Devis gratuit copropriété',
    highlight: 'Droit à la prise garanti',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-12%' });
  const Icon = service.icon;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 2) * 0.12, ease: [0.33, 1, 0.68, 1] }}
      className="group bg-white border border-gray-100 rounded-3xl p-8 md:p-10 hover:border-[#1A5C2A]/20 hover:shadow-2xl hover:shadow-[#1A5C2A]/6 transition-all duration-500 hover:-translate-y-1"
    >
      <div className="w-14 h-14 rounded-2xl bg-[#F0F7F2] flex items-center justify-center mb-7 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-7 h-7 text-[#1A5C2A]" />
      </div>
      <h3 className="text-xl md:text-2xl font-black text-[#111714] mb-3 tracking-tight" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
        {service.title}
      </h3>
      <p className="text-gray-500 font-light leading-relaxed mb-6 text-sm md:text-base">
        {service.description}
      </p>
      <ul className="space-y-2">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A5C2A] flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Installation() {
  return (
    <div className="min-h-screen bg-white pt-28">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#1A5C2A]" />
            <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Installation IRVE</span>
          </div>
          <h1 className="text-[clamp(2.8rem,6vw,5.5rem)] font-black text-[#111714] tracking-tight leading-[1.05] mb-6" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
            Rechargez chez vous, <br className="hidden md:block" />
            <span className="text-[#1A5C2A]">simplement</span>
          </h1>
          <p className="text-lg text-gray-500 font-light leading-relaxed max-w-2xl mb-8">
            Installation clé en main par des techniciens certifiés IRVE. Devis gratuit, installation rapide, et vous rechargez votre véhicule dès ce soir.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#1A5C2A] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#227337] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Demander un devis gratuit
            </Link>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#F0F7F2] rounded-full">
              <Award className="w-5 h-5 text-[#1A5C2A]" />
              <span className="text-sm font-medium text-[#1A5C2A]">Installateur certifié IRVE</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#1A5C2A]" />
              <span>Intervention sous 7 jours</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#1A5C2A]" />
              <span>Garantie 2 ans minimum</span>
            </div>
            <div className="flex items-center gap-2">
              <Euro className="w-4 h-4 text-[#1A5C2A]" />
              <span>Éligible crédit d'impôt</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Photo banner ──────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative rounded-2xl overflow-hidden h-[220px] md:h-[300px]">
            <img
              src="/img/installation-maison.jpg"
              alt="Borne de recharge murale installée sur une maison individuelle"
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(27,94,56,0.60) 0%, transparent 55%)' }} />
            <span className="absolute bottom-4 left-4 text-white text-[10px] font-bold uppercase tracking-[0.15em]">Maison individuelle</span>
          </div>
          <div className="relative rounded-2xl overflow-hidden h-[220px] md:h-[300px]">
            <img
              src="/img/installation-parking.jpg"
              alt="Bornes de recharge rapide pour parking d'entreprise ou copropriété"
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(27,94,56,0.60) 0%, transparent 55%)' }} />
            <span className="absolute bottom-4 left-4 text-white text-[10px] font-bold uppercase tracking-[0.15em]">Entreprise / Parking</span>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>

      {/* Types section */}
      <div className="bg-[#F0F7F2] py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-black text-[#111714] mb-4" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
              Pour qui ?
            </h2>
            <p className="text-gray-500 font-light max-w-xl mx-auto">
              Des solutions adaptées à chaque situation : maison, entreprise ou copropriété.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {types.map((type, i) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl p-8 border border-[#1A5C2A]/10 hover:shadow-xl hover:border-[#1A5C2A]/30 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#1A5C2A] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-xs font-bold text-[#F97316] bg-[#F97316]/10 px-3 py-1 rounded-full">
                      {type.highlight}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-[#111714] mb-3" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    {type.title}
                  </h3>
                  <p className="text-gray-500 font-light leading-relaxed mb-6 text-sm">
                    {type.description}
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#1A5C2A] text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-[#227337] transition-all"
                  >
                    {type.cta} <span>→</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA strip */}
      <div className="bg-[#1A5C2A] py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-2" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
              Prêt à installer votre borne ?
            </h2>
            <p className="text-white/70 font-light">Demandez votre devis gratuit et sans engagement.</p>
          </div>
          <Link to="/contact" className="flex-shrink-0 bg-white text-[#1A5C2A] px-8 py-4 rounded-full font-bold text-sm hover:bg-white/90 transition-colors">
            Demander un devis
          </Link>
        </div>
      </div>
    </div>
  );
}
