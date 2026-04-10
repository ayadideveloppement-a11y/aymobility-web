import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowLeft, Mail } from 'lucide-react';
import React from 'react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center pt-20">
      <div className="max-w-2xl mx-auto px-6 text-center">
        {/* 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        >
          <div
            className="text-[clamp(6rem,20vw,12rem)] font-black text-[#1A5C2A] leading-none mb-2 select-none"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            404
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.33, 1, 0.68, 1] }}
        >
          <h1
            className="text-2xl md:text-3xl font-black text-[#111714] mb-4"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            Page introuvable
          </h1>
          <p className="text-gray-500 font-light leading-relaxed mb-10 max-w-md mx-auto">
            La page que vous cherchez n'existe pas ou a été déplacée.
            Retournez à l'accueil ou contactez-nous si vous pensez que c'est une erreur.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-[#1A5C2A] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#227337] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#1A5C2A]/25"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour à l'accueil
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#1A5C2A]/20 text-[#1A5C2A] px-8 py-4 rounded-full font-bold text-sm hover:border-[#1A5C2A] hover:bg-[#F0F7F2] transition-all duration-300 hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              Nous contacter
            </Link>
          </div>
        </motion.div>

        {/* Déco */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-16 flex items-center justify-center gap-2 text-sm text-gray-400 font-light"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A5C2A]" />
          Installateur certifié IRVE · Basé à Lyon · Toute la France
        </motion.div>
      </div>
    </div>
  );
}
