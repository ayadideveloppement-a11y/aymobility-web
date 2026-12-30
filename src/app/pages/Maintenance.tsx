import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState, useCallback } from 'react';
import { Wrench, Shield, Clock, CheckCircle, AlertTriangle, Settings, Phone, Zap, BadgeCheck, Sun, FileText, Users, MonitorCheck } from 'lucide-react';
import { Link } from 'react-router';
import React from 'react';
import { MaintenanceTunnel } from '../components/MaintenanceTunnel';
import { siteConfig } from '../../config/site.config';

const services = [
  {
    icon: Shield,
    title: 'Maintenance préventive',
    description: 'Anticipez les pannes avec des visites régulières. Prolongez la durée de vie de vos équipements et évitez les mauvaises surprises.',
    features: ['Visite annuelle complète', 'Nettoyage & vérifications', 'Mises à jour firmware', 'Rapport détaillé'],
    accent: '#1A5C2A',
  },
  {
    icon: Wrench,
    title: 'Maintenance corrective',
    description: 'Borne en panne ? Nos techniciens interviennent rapidement pour diagnostiquer et réparer. Pièces détachées garanties.',
    features: ['Diagnostic précis', 'Remplacement pièces', 'Remise en service rapide', 'Garantie 1 an pièces'],
    accent: '#F97316',
  },
  {
    icon: AlertTriangle,
    title: 'Dépannage urgent 24/7',
    description: 'Une urgence ? Notre hotline est disponible 24h/24. Intervention prioritaire sous 4h pour les contrats premium.',
    features: ['Hotline 24h/24', 'Intervention sous 4h*', 'Technicien dédié', 'Suivi temps réel'],
    accent: '#227337',
  },
];

const advantages = [
  {
    icon: CheckCircle,
    title: '95% de disponibilité garantie',
    description: 'Avec un contrat de maintenance, vos bornes restent opérationnelles. Moins de pannes, moins de stress.',
  },
  {
    icon: Settings,
    title: 'Performance maximale',
    description: 'Des bornes bien entretenues chargent plus vite et durent plus longtemps. Protégez votre investissement.',
  },
  {
    icon: Phone,
    title: 'Un interlocuteur unique',
    description: 'Votre technicien attitré connaît votre installation. Historique complet, réactivité garantie.',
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

export default function Maintenance() {
  const [selectedFormule, setSelectedFormule] = useState<string | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = useCallback((formule: string) => {
    setSelectedFormule(formule);
    // Laisse React re-rendre avant de scroller
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-28">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#1A5C2A]" />
            <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Maintenance</span>
          </div>
          <h1 className="text-[clamp(2.8rem,6vw,5.5rem)] font-black text-[#111714] tracking-tight leading-[1.05] mb-6" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
            Zéro panne, <span className="text-[#1A5C2A]">zéro souci</span>
          </h1>
          <p className="text-lg text-gray-500 font-light leading-relaxed max-w-2xl mb-8">
            Une borne en panne, c'est une voiture qui ne charge pas. Protégez votre investissement avec nos contrats de maintenance sur mesure.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <button
              onClick={() => {
                document.getElementById('formulaire-maintenance')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className="inline-flex items-center gap-2 bg-[#1A5C2A] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#227337] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Demander un contrat
            </button>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Bonjour AYMOBILITY, j'ai une borne en panne et j'ai besoin d'une intervention urgente. Pouvez-vous intervenir rapidement ?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-[#F97316] text-[#F97316] px-8 py-4 rounded-full font-bold text-sm hover:bg-[#F97316] hover:text-white transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              Dépannage urgent
            </a>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#F97316]" />
              <span>Intervention sous 4h*</span>
            </div>
            <div className="flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-[#1A5C2A]" />
              <span>Techniciens certifiés IRVE</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#1A5C2A]" />
              <span>Pièces garanties 1 an</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Photo bannière ────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-12">
        <div className="relative rounded-2xl overflow-hidden h-[220px] md:h-[360px]">
          <img
            src="/img/maintenance.jpg"
            alt="Technicien AYMOBILITY en intervention de maintenance sur un tableau électrique de borne de recharge"
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(27,94,56,0.55) 0%, rgba(27,94,56,0.10) 60%, transparent 80%)' }} />
          <div className="absolute bottom-5 left-6 md:left-8">
            <span className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full">
              Maintenance certifiée IRVE
            </span>
          </div>
        </div>
      </div>

      {/* Stats banner */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-[#111714] rounded-2xl p-6 md:p-8 text-white grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-[#F97316] mb-1" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>4h</div>
            <div className="text-xs text-white/70">délai d'intervention*</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-[#22C55E] mb-1" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>95%</div>
            <div className="text-xs text-white/70">taux de disponibilité</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-white mb-1" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>24/7</div>
            <div className="text-xs text-white/70">hotline disponible</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-white mb-1" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>100%</div>
            <div className="text-xs text-white/70">France couverte</div>
          </div>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
           SECTION 1 — 4 PILIERS
      ═══════════════════════════════════════════════════════════════ */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#1B5E38]" />
              <span className="text-xs font-bold text-[#1B5E38] uppercase tracking-widest">Ce qui nous différencie</span>
            </div>
            <h2
              className="text-[clamp(1.8rem,4vw,3rem)] font-black text-[#1A1A1A] tracking-tight leading-[1.1]"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              Une maintenance qui protège<br className="hidden md:block" /> votre investissement
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                num: '01',
                Icon: Sun,
                tag: 'Différenciant #1',
                title: 'Contrat SLA garanti 95% uptime',
                desc: 'Le seul en France à afficher publiquement un taux de disponibilité contractuel avec pénalités en cas de non-respect.',
              },
              {
                num: '02',
                Icon: Zap,
                tag: 'Rapidité',
                title: 'Intervention sous 4h zone Lyon',
                desc: 'Engagement de réponse le plus rapide du marché. Hotline dédiée 7j/7. Les grands acteurs répondent en 48-72h.',
              },
              {
                num: '03',
                Icon: MonitorCheck,
                tag: 'Fidélisation',
                title: 'Rapport client mensuel automatisé',
                desc: 'Chaque client reçoit un rapport PDF mensuel : sessions de recharge, disponibilité, interventions. Aucun concurrent ne le fait.',
              },
              {
                num: '04',
                Icon: Users,
                tag: 'Confiance client',
                title: 'Tarification transparente en ligne',
                desc: 'Prix affichés sur le site. Rupture totale avec les pratiques opaques du secteur. Crée la confiance immédiatement.',
              },
            ].map((p, i) => (
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
                viewport={{ once: true }}
                className="group bg-white rounded-xl p-6 border border-[#E2E8E4] hover:border-[#1B5E38] transition-colors duration-300"
                style={{ borderWidth: '0.5px' }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: '#E8F5EE' }}
                  >
                    <p.Icon className="w-5 h-5" style={{ color: '#1B5E38' }} />
                  </div>
                  <span
                    className="text-[10px] font-bold px-3 py-1 rounded-full"
                    style={{ background: '#E8F5EE', color: '#1B5E38' }}
                  >
                    {p.tag}
                  </span>
                </div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">{p.num}</p>
                <h3
                  className="text-lg font-black text-[#1A1A1A] mb-3 leading-snug"
                  style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
                >
                  {p.title}
                </h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
           SECTION 2 — 3 MÉTRIQUES SLA
      ═══════════════════════════════════════════════════════════════ */}
      <div style={{ background: '#F7FAF7' }} className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span
                className="text-[10px] font-bold px-3 py-1.5 rounded-full text-white"
                style={{ background: '#1B5E38' }}
              >
                Unique en France
              </span>
            </div>
            <h2
              className="text-[clamp(1.8rem,4vw,3rem)] font-black text-[#1A1A1A] tracking-tight leading-[1.1]"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              Nos engagements contractuels
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { value: '95%',  label: 'Uptime garanti',         sub: 'Contractuellement engagé avec pénalités' },
              { value: '<4h',  label: 'Délai d\'intervention',  sub: 'Zone Grand Lyon — le plus rapide du marché' },
              { value: '7j/7', label: 'Hotline dédiée',         sub: 'Votre technicien attitré vous connaît' },
            ].map((m, i) => (
              <motion.div
                key={m.value}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                viewport={{ once: true }}
                className="text-center rounded-2xl p-8 border"
                style={{ background: '#FFFFFF', borderColor: '#E2E8E4', borderWidth: '0.5px' }}
              >
                <div
                  className="text-[clamp(2.4rem,5vw,3.5rem)] font-black mb-2 leading-none"
                  style={{ fontFamily: 'Bricolage Grotesque, sans-serif', color: '#1B5E38' }}
                >
                  {m.value}
                </div>
                <div className="text-sm font-bold text-[#1A1A1A] mb-1">{m.label}</div>
                <div className="text-xs text-gray-400 font-light">{m.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
           SECTION 3 — COMPARATIF
      ═══════════════════════════════════════════════════════════════ */}
      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-[clamp(1.8rem,4vw,3rem)] font-black text-[#1A1A1A] tracking-tight leading-[1.1]"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              AYMOBILITY vs concurrents
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Colonne concurrents */}
            <div className="rounded-2xl p-7 border" style={{ background: '#FAFAFA', borderColor: '#E2E8E4', borderWidth: '1px' }}>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Les autres</p>
              <ul className="space-y-4">
                {[
                  'Pas de SLA affiché publiquement',
                  'Délai intervention 48–72h',
                  'Pas de rapport client mensuel',
                  'Prix opaques sur devis uniquement',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-500">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 2l6 6M8 2L2 8" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Colonne AYMOBILITY */}
            <div
              className="rounded-2xl p-7 border"
              style={{ background: '#FFFFFF', borderColor: '#1B5E38', borderWidth: '1.5px' }}
            >
              <div className="flex items-center justify-between mb-5">
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#1B5E38' }}>AYMOBILITY</p>
                <span
                  className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white"
                  style={{ background: '#1B5E38' }}
                >
                  Notre promesse
                </span>
              </div>
              <ul className="space-y-4">
                {[
                  'SLA 95% uptime contractuel public',
                  'Intervention <4h zone Lyon',
                  'Rapport PDF mensuel automatique',
                  'Tarifs affichés en ligne',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#1A1A1A]">
                    <span
                      className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: '#E8F5EE' }}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5.5L4 7.5L8 3" stroke="#1B5E38" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
           SECTION 4 — 3 FORMULES
      ═══════════════════════════════════════════════════════════════ */}
      <div style={{ background: '#F7FAF7' }} className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-[clamp(1.8rem,4vw,3rem)] font-black text-[#1A1A1A] tracking-tight leading-[1.1]"
              style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
            >
              Choisissez votre formule
            </h2>
            <p className="text-gray-500 font-light mt-3 text-sm">Tarif personnalisé selon votre parc de bornes — devis gratuit sous 24h.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: 'Essentiel',
                target: 'Particulier / 1–2 bornes',
                badge: null,
                featured: false,
                features: ['Intervention sous 48h', 'Rapport trimestriel', 'Hotline 5j/7'],
              },
              {
                name: 'Pro',
                target: 'Copropriété / PME',
                badge: 'Le plus choisi',
                featured: true,
                features: ['SLA 95% uptime garanti', 'Intervention sous 4h', 'Rapport mensuel PDF', 'Hotline 7j/7'],
              },
              {
                name: 'Entreprise',
                target: 'Parc > 10 bornes',
                badge: null,
                featured: false,
                features: ['SLA personnalisé', 'Technicien dédié', 'Rapport hebdomadaire', 'Support prioritaire 24/7'],
              },
            ].map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="rounded-xl p-7 flex flex-col"
                style={{
                  background: '#FFFFFF',
                  border: plan.featured ? '1.5px solid #1B5E38' : '0.5px solid #E2E8E4',
                }}
              >
                {/* Badge */}
                <div className="mb-4" style={{ minHeight: 24 }}>
                  {plan.badge && (
                    <span
                      className="text-[10px] font-bold px-3 py-1 rounded-full text-white"
                      style={{ background: '#1B5E38' }}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                {/* Name + target */}
                <h3
                  className="text-xl font-black text-[#1A1A1A] mb-1"
                  style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
                >
                  {plan.name}
                </h3>
                <p className="text-xs text-gray-400 font-medium mb-4">{plan.target}</p>

                {/* Price note */}
                <p className="text-sm text-gray-500 font-light italic mb-6">
                  Tarif sur mesure selon votre parc
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-[#1A1A1A]">
                      <span
                        className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                        style={{ background: '#E8F5EE' }}
                      >
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <path d="M1.5 4.5L3 6L6.5 2.5" stroke="#1B5E38" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  type="button"
                  onClick={() => scrollToForm(plan.name.toLowerCase())}
                  className="block w-full text-center text-sm font-bold py-3 rounded-full transition-all duration-200"
                  style={{
                    background: plan.featured ? '#1B5E38' : 'transparent',
                    color: plan.featured ? '#FFFFFF' : '#1B5E38',
                    border: plan.featured ? 'none' : '1.5px solid #1B5E38',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      plan.featured ? '#154D2E' : '#E8F5EE';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      plan.featured ? '#1B5E38' : 'transparent';
                  }}
                >
                  Être rappelé →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>

      {/* Advantages section */}
      <div className="bg-[#F8FAF8] py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-black text-[#111714] mb-4" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
              Les avantages
            </h2>
            <p className="text-gray-500 font-light max-w-xl mx-auto">
              Un contrat de maintenance, c'est la garantie d'une borne toujours opérationnelle.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advantages.map((adv, i) => {
              const Icon = adv.icon;
              return (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#1A5C2A] flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-black text-[#111714] mb-3" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    {adv.title}
                  </h3>
                  <p className="text-gray-500 font-light leading-relaxed text-sm">
                    {adv.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
           SECTION FORMULAIRE — id="formulaire-maintenance"
      ═══════════════════════════════════════════════════════════════ */}
      <div
        id="formulaire-maintenance"
        ref={formRef}
        className="py-20"
        style={{ background: '#F7FAF7', scrollMarginTop: '80px' }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Texte gauche */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#1B5E38]" />
                <span className="text-xs font-bold text-[#1B5E38] uppercase tracking-widest">Être rappelé</span>
              </div>
              <h2
                className="text-[clamp(1.8rem,4vw,3rem)] font-black text-[#1A1A1A] tracking-tight leading-[1.1] mb-4"
                style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
              >
                Un expert vous rappelle sous 24h
              </h2>
              <p className="text-gray-500 font-light leading-relaxed mb-8">
                Dites-nous quelle formule vous intéresse et vos besoins. Un technicien AYMOBILITY vous contacte rapidement pour établir votre devis personnalisé.
              </p>
              {/* Récap formule sélectionnée */}
              {selectedFormule && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 10,
                    background: '#E8F5EE',
                    borderLeft: '3px solid #1B5E38',
                    marginBottom: 24,
                  }}
                >
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#1B5E38' }}>
                    Formule{' '}
                    <strong style={{ textTransform: 'capitalize' }}>{selectedFormule}</strong>{' '}
                    pré-sélectionnée ✓
                  </span>
                </motion.div>
              )}
              <ul className="space-y-3">
                {[
                  'Réponse garantie sous 24h',
                  'Devis gratuit et sans engagement',
                  'Technicien certifié IRVE',
                ].map(item => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                    <span className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background: '#E8F5EE' }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4.5L3 6L6.5 2.5" stroke="#1B5E38" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Tunnel de devis */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <MaintenanceTunnel
                initialFormule={selectedFormule ?? undefined}
                key={selectedFormule ?? 'default'}
              />
            </motion.div>

          </div>
        </div>
      </div>

      {/* CTA strip */}
      <div className="bg-[#1A5C2A] py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-2" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
              Besoin d'un contrat de maintenance ?
            </h2>
            <p className="text-white/70 font-light">Demandez votre devis personnalisé et protégez votre investissement.</p>
          </div>
          <Link to="/contact" className="flex-shrink-0 bg-white text-[#1A5C2A] px-8 py-4 rounded-full font-bold text-sm hover:bg-white/90 transition-colors">
            Contrat de maintenance
          </Link>
        </div>
      </div>
    </div>
  );
}
