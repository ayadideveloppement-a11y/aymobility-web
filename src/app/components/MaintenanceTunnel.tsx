import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import React from 'react';

// ─── Palette ─────────────────────────────────────────────────────────────────
const G      = '#1B5E38';
const G_DARK = '#154D2E';
const G_SOFT = '#E8F5EE';
const TEXT   = '#1A1A1A';
const WHITE  = '#FFFFFF';
const BORDER = '#E2E8E4';
const TRACK  = '#E2E8E4';
const ERR    = '#DC2626';

// ─── Config des 6 étapes ────────────────────────────────────────────────────
const STEPS = [
  {
    id: 1,
    pct: 16,
    question: 'Quel est votre type de site ?',
    options: ['Maison individuelle', 'Copropriété', 'Entreprise', 'Parking public / privé'],
  },
  {
    id: 2,
    pct: 33,
    question: 'Combien de bornes à maintenir ?',
    options: ['1 à 2 bornes', '3 à 5 bornes', '6 à 10 bornes', 'Plus de 10 bornes'],
  },
  {
    id: 3,
    pct: 50,
    question: 'Quelle est la marque de vos bornes ?',
    options: ['Wallbox', 'Schneider Electric', 'Legrand', 'ABB', 'Je ne sais pas / Autre'],
  },
  {
    id: 4,
    pct: 66,
    question: 'Quel type de contrat recherchez-vous ?',
    options: [
      'Maintenance préventive uniquement',
      'Maintenance curative (pannes)',
      'Les deux (préventif + curatif)',
    ],
  },
  {
    id: 5,
    pct: 83,
    question: 'Quelle est votre urgence ?',
    options: ['Panne en cours — urgent', 'Planifier sous 1 mois', 'Juste me renseigner'],
  },
] as const;

type StepId = 1 | 2 | 3 | 4 | 5 | 6;

// ─── Barre de progression ────────────────────────────────────────────────────
function ProgressBar({ pct, step }: { pct: number; step: StepId }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{
          fontSize: '0.7rem', fontWeight: 700, color: '#6B7C74',
          letterSpacing: '0.07em', textTransform: 'uppercase',
        }}>
          Étape {step} sur 6
        </span>
        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: G }}>{pct}%</span>
      </div>
      <div style={{ height: 4, background: TRACK, borderRadius: 999, overflow: 'hidden' }}>
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
          style={{ height: '100%', background: G, borderRadius: 999 }}
        />
      </div>
    </div>
  );
}

// ─── Card radio ──────────────────────────────────────────────────────────────
function RadioCard({ label, selected, onClick }: {
  label: string; selected: boolean; onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: '100%', textAlign: 'left', padding: '14px 18px', borderRadius: 12,
        border: `1.5px solid ${selected ? G : BORDER}`,
        background: selected ? G_SOFT : WHITE,
        color: selected ? G : TEXT,
        fontWeight: selected ? 600 : 400, fontSize: '0.93rem',
        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14,
        transition: 'border-color 0.15s, background 0.15s', fontFamily: 'inherit',
      }}
    >
      <span style={{
        width: 18, height: 18, borderRadius: '50%',
        border: `2px solid ${selected ? G : '#BDC9C3'}`,
        flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'border-color 0.15s',
      }}>
        {selected && <span style={{ width: 8, height: 8, borderRadius: '50%', background: G, display: 'block' }} />}
      </span>
      {label}
    </button>
  );
}

// ─── Étape radio avec erreur inline ─────────────────────────────────────────
function StepRadio({ question, options, value, onChange, error }: {
  question: string; options: readonly string[];
  value: string; onChange: (v: string) => void; error?: string;
}) {
  return (
    <div>
      <h2 style={{
        fontFamily: 'Bricolage Grotesque, sans-serif',
        fontSize: 'clamp(1.15rem, 2.8vw, 1.45rem)',
        fontWeight: 800, color: TEXT, marginBottom: 20, lineHeight: 1.25,
      }}>
        {question}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {options.map(opt => (
          <RadioCard key={opt} label={opt} selected={value === opt} onClick={() => onChange(opt)} />
        ))}
      </div>
      {error && (
        <p style={{ marginTop: 10, fontSize: '0.78rem', color: ERR, fontWeight: 500 }}>
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Champ texte ─────────────────────────────────────────────────────────────
function Field({ label, placeholder, value, onChange, type = 'text', error }: {
  label: string; placeholder: string; value: string;
  onChange: (v: string) => void; type?: string; error?: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={{
        display: 'block', fontSize: '0.7rem', fontWeight: 700, color: '#6B7C74',
        textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6, fontFamily: 'inherit',
      }}>
        {label}
      </label>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '12px 16px', borderRadius: 10,
          border: `1.5px solid ${error ? ERR : focused ? G : BORDER}`,
          background: '#FAFBFA', fontSize: '0.9rem', color: TEXT,
          outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit',
          transition: 'border-color 0.15s',
        }}
      />
      {error && (
        <span style={{ fontSize: '0.72rem', color: ERR, marginTop: 4, display: 'block' }}>
          {error}
        </span>
      )}
    </div>
  );
}

// ─── Boutons navigation ───────────────────────────────────────────────────────
function BtnPrev({ onClick }: { onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <button type="button" onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 6,
        background: hov ? G_SOFT : 'transparent',
        border: `1.5px solid ${G}`, borderRadius: 50, padding: '10px 20px',
        fontSize: '0.85rem', fontWeight: 600, color: G, cursor: 'pointer',
        fontFamily: 'inherit', transition: 'background 0.15s',
      }}
    >
      <ArrowLeft style={{ width: 15, height: 15 }} /> Précédent
    </button>
  );
}

function BtnNext({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: disabled ? BORDER : hov ? G_DARK : G,
        color: disabled ? '#9AADA4' : WHITE,
        border: 'none', borderRadius: 50, padding: '11px 26px',
        fontSize: '0.88rem', fontWeight: 700,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'inherit', transition: 'background 0.15s',
      }}
    >
      Suivant <ArrowRight style={{ width: 15, height: 15 }} />
    </button>
  );
}

function BtnSubmit({ loading, onClick }: { loading: boolean; onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <button type="button" onClick={onClick} disabled={loading}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: loading ? BORDER : hov ? G_DARK : G,
        color: loading ? '#9AADA4' : WHITE,
        border: 'none', borderRadius: 50, padding: '11px 28px',
        fontSize: '0.88rem', fontWeight: 700,
        cursor: loading ? 'not-allowed' : 'pointer',
        fontFamily: 'inherit', transition: 'background 0.15s',
      }}
    >
      {loading
        ? <><Loader2 className="animate-spin" style={{ width: 15, height: 15 }} /> Envoi...</>
        : <>Être rappelé <ArrowRight style={{ width: 15, height: 15 }} /></>}
    </button>
  );
}

// ─── Composant principal ──────────────────────────────────────────────────────
type Answers = Record<1 | 2 | 3 | 4 | 5, string>;
type ContactData = { nom: string; codePostal: string; telephone: string; email: string };
const EMPTY_CONTACT: ContactData = { nom: '', codePostal: '', telephone: '', email: '' };

interface MaintenanceTunnelProps {
  /** Formule pré-sélectionnée depuis les cards plan ('essentiel' | 'pro' | 'entreprise') */
  initialFormule?: string;
}

export function MaintenanceTunnel({ initialFormule }: MaintenanceTunnelProps) {
  const [step, setStep]         = useState<StepId>(1);
  const [answers, setAnswers]   = useState<Partial<Answers>>({});
  const [radioErr, setRadioErr] = useState('');
  const [contact, setContact]   = useState<ContactData>(EMPTY_CONTACT);
  const [contactErr, setContactErr] = useState<Partial<ContactData>>({});
  const [status, setStatus]     = useState<'idle' | 'loading' | 'success'>('idle');

  // Formule affichée (depuis prop)
  const formuleName = initialFormule
    ? initialFormule.charAt(0).toUpperCase() + initialFormule.slice(1)
    : null;

  // Progression courante
  const pct = step <= 5 ? STEPS[step - 1].pct : 100;

  // Setter réponse radio
  const setAnswer = (s: 1 | 2 | 3 | 4 | 5) => (v: string) => {
    setAnswers(a => ({ ...a, [s]: v }));
    setRadioErr('');
  };

  // Validation radio : vérifie que l'étape courante a une réponse
  const goNext = (from: 1 | 2 | 3 | 4 | 5) => {
    if (!answers[from]) {
      setRadioErr('Veuillez sélectionner une option pour continuer.');
      return;
    }
    setRadioErr('');
    setStep((from + 1) as StepId);
  };

  const goPrev = (from: StepId) => {
    setRadioErr('');
    setStep((from - 1) as StepId);
  };

  // Validation contact
  const validateContact = (): boolean => {
    const e: Partial<ContactData> = {};
    if (!contact.nom.trim())                              e.nom        = 'Ce champ est requis';
    if (!contact.codePostal.trim())                       e.codePostal = 'Ce champ est requis';
    if (!/^[\d\s+\-().]{7,}$/.test(contact.telephone))   e.telephone  = 'Numéro invalide (format FR attendu)';
    if (!contact.email.includes('@'))                      e.email      = 'Adresse email invalide';
    setContactErr(e);
    return Object.keys(e).length === 0;
  };

  const set = (f: keyof ContactData) => (v: string) => {
    setContact(c => ({ ...c, [f]: v }));
    setContactErr(e => ({ ...e, [f]: undefined }));
  };

  const handleSubmit = async () => {
    if (!validateContact()) return;
    setStatus('loading');

    const lines = [
      formuleName        ? `Formule : ${formuleName}`               : '',
      answers[1]         ? `Type de site : ${answers[1]}`           : '',
      answers[2]         ? `Nombre de bornes : ${answers[2]}`       : '',
      answers[3]         ? `Marque bornes : ${answers[3]}`          : '',
      answers[4]         ? `Type de contrat : ${answers[4]}`        : '',
      answers[5]         ? `Urgence : ${answers[5]}`                : '',
      contact.codePostal ? `Code postal : ${contact.codePostal}`    : '',
    ].filter(Boolean);

    const payload = {
      name:    contact.nom,
      email:   contact.email,
      phone:   contact.telephone,
      message: lines.join('\n'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
    } catch {
      console.log('[MaintenanceTunnel] soumis :', payload);
    }
    setStatus('success');
  };

  // ── Confirmation ──────────────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          background: WHITE, border: `1.5px solid ${BORDER}`, borderRadius: 16,
          padding: 'clamp(32px, 6vw, 52px)', textAlign: 'center',
          boxShadow: '0 2px 12px rgba(27,94,56,0.07)',
        }}
      >
        <div style={{
          width: 60, height: 60, background: G, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
        }}>
          <svg width="26" height="26" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 style={{
          fontFamily: 'Bricolage Grotesque, sans-serif',
          fontSize: 'clamp(1.25rem, 3vw, 1.55rem)',
          fontWeight: 900, color: TEXT, marginBottom: 10,
        }}>
          Merci pour votre demande.
        </h3>
        <p style={{ color: '#6B7C74', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
          Un technicien AYMOBILITY vous rappelle sous 24h pour étudier votre contrat maintenance.
        </p>
      </motion.div>
    );
  }

  // ── Tunnel ────────────────────────────────────────────────────────────────
  return (
    <div style={{
      background: WHITE, border: `1.5px solid ${BORDER}`, borderRadius: 16,
      padding: 'clamp(24px, 5vw, 44px)',
      boxShadow: '0 2px 12px rgba(27,94,56,0.07)',
    }}>
      {/* Bandeau formule pré-sélectionnée */}
      {formuleName && (
        <div style={{
          marginBottom: 20, padding: '10px 14px', borderRadius: 10,
          background: G_SOFT, borderLeft: `3px solid ${G}`,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" fill={G} />
            <path d="M4.5 7.5L6 9L9.5 5.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: G }}>
            Formule <strong>{formuleName}</strong> sélectionnée ✓
          </span>
        </div>
      )}

      <ProgressBar pct={pct} step={step} />

      <AnimatePresence mode="wait">

        {/* ── Étapes 1–5 : radios ─────────────────────────────────────── */}
        {(step === 1 || step === 2 || step === 3 || step === 4 || step === 5) && (() => {
          const cfg = STEPS[step - 1];
          const val = answers[step as 1|2|3|4|5] ?? '';
          return (
            <motion.div key={`s${step}`}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}
            >
              <StepRadio
                question={cfg.question}
                options={cfg.options}
                value={val}
                onChange={setAnswer(step as 1|2|3|4|5)}
                error={radioErr}
              />
              <div style={{ marginTop: 28, display: 'flex', justifyContent: step === 1 ? 'flex-end' : 'space-between', alignItems: 'center' }}>
                {step > 1 && <BtnPrev onClick={() => goPrev(step)} />}
                <BtnNext disabled={false} onClick={() => goNext(step as 1|2|3|4|5)} />
              </div>
            </motion.div>
          );
        })()}

        {/* ── Étape 6 : Coordonnées ────────────────────────────────────── */}
        {step === 6 && (
          <motion.div key="s6"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}
          >
            <h2 style={{
              fontFamily: 'Bricolage Grotesque, sans-serif',
              fontSize: 'clamp(1.15rem, 2.8vw, 1.45rem)',
              fontWeight: 800, color: TEXT, marginBottom: 20, lineHeight: 1.25,
            }}>
              Vos coordonnées
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <Field label="Nom Prénom *" placeholder="Jean Dupont"
                  value={contact.nom} onChange={set('nom')} error={contactErr.nom} />
              </div>
              <Field label="Code postal *" placeholder="69001"
                value={contact.codePostal} onChange={set('codePostal')} error={contactErr.codePostal} />
              <Field label="Téléphone *" placeholder="06 12 34 56 78"
                value={contact.telephone} onChange={set('telephone')} type="tel" error={contactErr.telephone} />
              <div style={{ gridColumn: '1 / -1' }}>
                <Field label="Email *" placeholder="jean@exemple.fr"
                  value={contact.email} onChange={set('email')} type="email" error={contactErr.email} />
              </div>
            </div>

            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <BtnPrev onClick={() => goPrev(6)} />
              <BtnSubmit loading={status === 'loading'} onClick={handleSubmit} />
            </div>

            <p style={{ marginTop: 12, fontSize: '0.72rem', color: '#9AADA4', textAlign: 'center' }}>
              Devis gratuit · Rappel sous 24h · Sans engagement
            </p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
