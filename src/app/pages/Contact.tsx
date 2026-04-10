import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';
import React from 'react';
import { siteConfig } from '../../config/site.config';
import { DevisTunnel } from '../components/DevisTunnel';

// ─── Composant ────────────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <div className="min-h-screen bg-white pt-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-32">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#1A5C2A]" />
            <span className="text-xs font-bold text-[#1A5C2A] uppercase tracking-widest">Contact</span>
          </div>
          <h1
            className="text-[clamp(2.8rem,6vw,5.5rem)] font-black text-[#111714] tracking-tight leading-[1.05] mb-4"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            Demandez votre<br />
            <span className="text-[#1A5C2A]">devis gratuit</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* ── Tunnel de devis ──────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <DevisTunnel />
          </motion.div>

          {/* ── Infos contact ─────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {[
              { icon: Mail,   label: 'Email',               value: siteConfig.email,        sub: 'Réponse sous 24h',    href: `mailto:${siteConfig.email}` },
              { icon: Phone,  label: 'Téléphone',           value: siteConfig.phoneDisplay, sub: 'Lun–Ven, 9h–18h',    href: `tel:${siteConfig.phone}` },
              { icon: MapPin, label: "Zone d'intervention", value: siteConfig.zoneLabel,    sub: 'Métropole & DOM-TOM', href: undefined },
            ].map(({ icon: Icon, label, value, sub, href }) => (
              <div key={label} className="flex gap-5 p-6 bg-[#F8FAF8] rounded-2xl border border-[#1A5C2A]/6">
                <div className="w-12 h-12 bg-[#F0F7F2] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#1A5C2A]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</div>
                  {href ? (
                    <a href={href} className="text-base font-bold text-[#111714] hover:text-[#1A5C2A] transition-colors block mb-0.5">{value}</a>
                  ) : (
                    <div className="text-base font-bold text-[#111714] mb-0.5">{value}</div>
                  )}
                  <div className="text-sm text-gray-400 font-light">{sub}</div>
                </div>
              </div>
            ))}

            <div className="bg-[#1A5C2A] rounded-3xl p-8 text-white">
              <h3 className="text-lg font-black mb-3" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                Nos engagements
              </h3>
              <ul className="space-y-2">
                {siteConfig.promises.map(s => (
                  <li key={s} className="flex items-center gap-2.5 text-sm text-white/80 font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
