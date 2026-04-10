import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Sun, Zap, PiggyBank, Leaf, Battery, BarChart, TrendingUp, Shield, Award, Euro, Calendar, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router';
import React from 'react';

const services = [
  {
    icon: BarChart,
    title: 'Étude personnalisée gratuite',
    description: 'Analyse complète de votre toiture, orientation, consommation et dimensionnement optimal. Simulation de production et rentabilité sur 25 ans.',
    features: ['Analyse de toiture & orientation', 'Étude d\'ensoleillement précise', 'Dimensionnement sur mesure', 'Simulation rentabilité 25 ans'],
    accent: '#1A5C2A',
  },
  {
    icon: Sun,
    title: 'Installation certifiée RGE',
    description: 'Pose de panneaux solaires dernière génération par nos équipes certifiées RGE QualiPV, éligibles aux aides de l\'État.',
    features: ['Panneaux bifaciaux Type N', 'Onduleurs premium garantis', 'Pose conforme DTU', 'Raccordement Enedis inclus'],
    accent: '#F97316',  // Keep orange as small accent for visual variety
  },
  {
    icon: Zap,
    title: 'Mise en service & suivi',
    description: 'Configuration complète, raccordement réseau et application de monitoring pour suivre votre production en temps réel.',
    features: ['Paramétrage optimisé', 'Tests de performance', 'App de suivi temps réel', 'Formation complète'],
    accent: '#227337',
  },
];

const benefits = [
  {
    icon: PiggyBank,
    title: 'Jusqu\'à 1 500€/an d\'économies',
    description: 'Réduisez drastiquement votre facture d\'électricité. Avec la hausse des tarifs, vos économies augmentent chaque année.',
  },
  {
    icon: TrendingUp,
    title: 'Rentabilité 8-12% par an',
    description: 'Un investissement plus rentable qu\'un livret d\'épargne. Amortissement en 7-10 ans, puis production gratuite pendant 15+ ans.',
  },
  {
    icon: Shield,
    title: 'Protection contre les hausses',
    description: 'Verrouillez le coût de votre électricité. Plus les tarifs augmentent, plus votre installation devient rentable.',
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
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.33, 1, 0.68, 1] }}
      className="group bg-white border border-gray-100 rounded-3xl p-8 md:p-10 hover:border-[#1A5C2A]/20 hover:shadow-2xl hover:shadow-[#1A5C2A]/6 transition-all duration-500 hover:-translate-y-1"
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-7 group-hover:scale-110 transition-transform duration-300"
        style={{ backgroundColor: `${service.accent}15` }}
      >
        <Icon className="w-7 h-7" style={{ color: service.accent }} />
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

export default function Solaire() {
  return (
    <div className="min-h-screen bg-white pt-28">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#1A5C2A]" />
            <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Énergie solaire</span>
          </div>
          <h1 className="text-[clamp(2.8rem,6vw,5.5rem)] font-black text-[#111714] tracking-tight leading-[1.05] mb-6" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
            Produisez votre propre électricité
          </h1>
          <p className="text-lg text-gray-500 font-light leading-relaxed max-w-2xl mb-8">
            2025 est l'année idéale pour investir dans le solaire. Profitez des aides de l'État, d'une TVA réduite à 5,5% et de tarifs de rachat garantis pendant 20 ans.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#1A5C2A] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#227337] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#1A5C2A]/25"
            >
              Étude gratuite à domicile
            </Link>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#F0F7F2] rounded-full">
              <Award className="w-5 h-5 text-[#1A5C2A]" />
              <span className="text-sm font-medium text-[#1A5C2A]">Installateur certifié RGE QualiPV</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Urgency banner */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-r from-[#1A5C2A] to-[#227337] rounded-2xl p-6 md:p-8 text-white"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Pourquoi investir maintenant ?</h3>
                <p className="text-white/80 text-sm">TVA à 5,5% pour les installations &lt;9kWc • Prime à l'autoconsommation • Tarif de rachat garanti 20 ans • Prix de l'électricité en hausse constante</p>
              </div>
            </div>
            <Link to="/contact" className="flex-shrink-0 bg-white text-[#1A5C2A] px-6 py-3 rounded-full font-bold text-sm hover:bg-white/90 transition-colors">
              Calculer mes économies
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ── Photos solaires ────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Grande photo */}
          <div className="relative rounded-2xl overflow-hidden h-[240px] md:h-[320px] md:col-span-3">
            <img
              src="/img/solaire-1.jpg"
              alt="Technicien certifié RGE installant des panneaux solaires sur une toiture résidentielle"
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(27,94,56,0.55) 0%, transparent 50%)' }} />
            <span className="absolute bottom-4 left-4 text-white text-[10px] font-bold uppercase tracking-[0.15em]">Installation RGE QualiPV</span>
          </div>
          {/* Petite photo */}
          <div className="relative rounded-2xl overflow-hidden h-[200px] md:h-[320px] md:col-span-2">
            <img
              src="/img/solaire-2.jpg"
              alt="Pose de panneaux photovoltaïques par un technicien certifié"
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(27,94,56,0.55) 0%, transparent 50%)' }} />
            <span className="absolute bottom-4 left-4 text-white text-[10px] font-bold uppercase tracking-[0.15em]">Panneaux bifaciaux Type N</span>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>

      {/* Benefits section */}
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
              Un investissement qui rapporte
            </h2>
            <p className="text-gray-500 font-light max-w-xl mx-auto">
              Contrairement à d'autres investissements, le solaire génère des économies immédiates et durables.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl p-8 border border-[#1A5C2A]/10"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#1A5C2A] flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-black text-[#111714] mb-3" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    {benefit.title}
                  </h3>
                  <p className="text-gray-500 font-light leading-relaxed text-sm">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Technology section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-black text-[#111714] mb-4" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
              Technologie de dernière génération
            </h2>
            <p className="text-gray-500 font-light max-w-2xl">
              Nous installons exclusivement des panneaux solaires haute performance pour maximiser votre production.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-[#F8FAF8] rounded-3xl p-8 border border-[#1A5C2A]/10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#1A5C2A] flex items-center justify-center">
                  <Sun className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#111714]" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    Panneaux bifaciaux Type N
                  </h3>
                  <p className="text-sm text-[#1A5C2A] font-bold">+30% de production</p>
                </div>
              </div>
              <ul className="space-y-3">
                {['Captent la lumière des deux côtés', 'Meilleure performance par temps nuageux', 'Dégradation minimale sur 25 ans', 'Protection anti-PID intégrée'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-[#1A5C2A] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-[#F8FAF8] rounded-3xl p-8 border border-[#1A5C2A]/10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#227337] flex items-center justify-center">
                  <Battery className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#111714]" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    Stockage intelligent
                  </h3>
                  <p className="text-sm text-[#1A5C2A] font-bold">Autoconsommation maximisée</p>
                </div>
              </div>
              <ul className="space-y-3">
                {['Batterie de stockage compatible', 'Utilisez votre énergie le soir', 'Backup en cas de coupure', 'Pilotage intelligent via app'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-[#1A5C2A] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Solar + EV combo section */}
      <div className="py-20 bg-[#F8FAF8]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="bg-[#111714] rounded-3xl p-10 md:p-16 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#22C55E] px-4 py-2 rounded-full text-sm font-bold mb-6">
                  <Zap className="w-4 h-4" />
                  Offre combinée
                </div>
                <h2 className="text-3xl md:text-4xl font-black mb-6" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                  Solaire + Borne de recharge ={' '}
                  <span className="text-[#22C55E]">L'autonomie totale</span>
                </h2>
                <p className="text-white/70 font-light leading-relaxed mb-6">
                  Combinez panneaux solaires et borne de recharge pour rouler gratuitement à l'énergie solaire. Votre voiture électrique devient un véritable véhicule zéro émission, zéro coût.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Rechargez gratuitement pendant les heures d\'ensoleillement',
                    'Revendez le surplus à EDF OA (tarif garanti 20 ans)',
                    'Amortissez votre installation 2x plus vite',
                    'Mobilité 100% verte et 100% locale'
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-white/90 font-light">
                      <CheckCircle2 className="w-5 h-5 text-[#22C55E] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#1A5C2A] text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-[#227337] transition-colors"
                >
                  Découvrir l'offre combinée
                </Link>
              </div>
              <div className="flex justify-center">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors">
                    <div className="text-4xl font-black text-[#22C55E] mb-2" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>1 500€</div>
                    <div className="text-xs text-white/70">d'économies par an</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors">
                    <div className="text-4xl font-black text-[#22C55E] mb-2" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>7-10</div>
                    <div className="text-xs text-white/70">ans d'amortissement</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors">
                    <div className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>25ans</div>
                    <div className="text-xs text-white/70">de garantie panneaux</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors">
                    <div className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>5,5%</div>
                    <div className="text-xs text-white/70">TVA réduite</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA strip */}
      <div className="bg-[#F0F7F2] py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-[#111714] mb-2" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
              Prêt à produire votre propre électricité ?
            </h2>
            <p className="text-gray-500 font-light">Étude personnalisée gratuite à domicile • Devis en 48h • Installation sous 4 semaines</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="flex-shrink-0 bg-[#1A5C2A] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#227337] transition-colors text-center">
              Demander mon étude gratuite
            </Link>
            <Link to="/contact" className="flex-shrink-0 bg-transparent border-2 border-[#1A5C2A]/20 text-[#1A5C2A] px-8 py-4 rounded-full font-bold text-sm hover:border-[#1A5C2A] hover:bg-[#1A5C2A]/5 transition-colors text-center">
              Être rappelé
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}