import { useId, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import React from 'react';
import { useEmailForm } from '../../hooks/useEmailForm';
import { FormSuccess } from './forms/FormSuccess';
import { FormError } from './forms/FormError';
import { Honeypot } from './forms/Honeypot';

// ─── Palette AYMOBILITY ───────────────────────────────────────────────────────
const GREEN      = '#1B5E38';
const GREEN_DARK = '#154D2E';
const TEXT       = '#1A1A1A';
const CARD_BG    = '#FFFFFF';
const BORDER     = '#E2E8E4';
const TRACK_BG   = '#E2E8E4';
const ERR        = '#C0392B';
const GREEN_SOFT = '#E8F5EE';

// ─── Formules disponibles (pour étape 0) ─────────────────────────────────────
const FORMULES = [
  { id: 'essentiel',  label: 'Essentiel',  sub: 'Particulier / 1–2 bornes' },
  { id: 'pro',        label: 'Pro',         sub: 'Copropriété / PME' },
  { id: 'entreprise', label: 'Entreprise',  sub: 'Parc > 10 bornes' },
] as const;

type FormulaId = typeof FORMULES[number]['id'] | string;

// ─── Barre de progression ─────────────────────────────────────────────────────
function ProgressBar({ pct, stepLabel }: { pct: number; stepLabel: string }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#6B7C74', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
          {stepLabel}
        </span>
        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: GREEN }}>{pct}%</span>
      </div>
      <div style={{ height: 4, background: TRACK_BG, borderRadius: 999, overflow: 'hidden' }}>
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
          style={{ height: '100%', background: GREEN, borderRadius: 999 }}
        />
      </div>
    </div>
  );
}

// ─── Card radio générique ─────────────────────────────────────────────────────
function RadioCard({ label, sub, selected, onClick }: {
  label: string;
  sub?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: '100%',
        textAlign: 'left',
        padding: '14px 18px',
        borderRadius: 12,
        border: `1.5px solid ${selected ? GREEN : BORDER}`,
        background: selected ? GREEN_SOFT : CARD_BG,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        transition: 'border-color 0.15s, background 0.15s',
        fontFamily: 'inherit',
      }}
    >
      {/* Dot radio */}
      <span style={{
        width: 18, height: 18,
        borderRadius: '50%',
        border: `2px solid ${selected ? GREEN : '#BDC9C3'}`,
        flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'border-color 0.15s',
      }}>
        {selected && <span style={{ width: 8, height: 8, borderRadius: '50%', background: GREEN, display: 'block' }} />}
      </span>
      <span>
        <span style={{ display: 'block', fontWeight: selected ? 600 : 400, fontSize: '0.93rem', color: selected ? GREEN : TEXT }}>
          {label}
        </span>
        {sub && (
          <span style={{ display: 'block', fontSize: '0.75rem', color: '#9AADA4', marginTop: 1 }}>{sub}</span>
        )}
      </span>
      {/* Badge "Votre choix" si pré-sélectionné */}
      {selected && (
        <span style={{
          marginLeft: 'auto',
          fontSize: '0.65rem', fontWeight: 700,
          padding: '2px 8px', borderRadius: 99,
          background: GREEN, color: '#fff',
          flexShrink: 0,
        }}>
          Votre choix
        </span>
      )}
    </button>
  );
}

// ─── Étape radio questions ────────────────────────────────────────────────────
function StepRadio({ question, options, value, onChange }: {
  question: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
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
    </div>
  );
}

// ─── Champ texte ──────────────────────────────────────────────────────────────
function Field({ label, placeholder, value, onChange, type = 'text', error, autoComplete, inputMode }: {
  label: string; placeholder: string; value: string;
  onChange: (v: string) => void; type?: string; error?: string;
  autoComplete?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
}) {
  const [focused, setFocused] = useState(false);
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} style={{
        display: 'block', fontSize: '0.7rem', fontWeight: 700,
        color: '#6B7C74', textTransform: 'uppercase', letterSpacing: '0.07em',
        marginBottom: 6, fontFamily: 'inherit',
      }}>
        {label}
      </label>
      <input
        id={id} type={type} placeholder={placeholder} value={value}
        autoComplete={autoComplete} inputMode={inputMode}
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '12px 16px', borderRadius: 10,
          border: `1.5px solid ${error ? ERR : focused ? GREEN : BORDER}`,
          background: '#FAFBFA', fontSize: '0.9rem', color: TEXT,
          outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit',
          transition: 'border-color 0.15s',
        }}
      />
      {error && <span id={errorId} role="alert" style={{ fontSize: '0.72rem', color: ERR, marginTop: 4, display: 'block' }}>{error}</span>}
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
        background: hov ? GREEN_SOFT : 'transparent',
        border: `1.5px solid ${GREEN}`, borderRadius: 50,
        padding: '10px 20px', fontSize: '0.85rem', fontWeight: 600,
        color: GREEN, cursor: 'pointer', fontFamily: 'inherit',
        transition: 'background 0.15s',
      }}
    >
      <ArrowLeft style={{ width: 15, height: 15 }} />
      Précédent
    </button>
  );
}

function BtnNext({ onClick, disabled, label = 'Suivant' }: {
  onClick: () => void; disabled: boolean; label?: string;
}) {
  const [hov, setHov] = useState(false);
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: disabled ? BORDER : hov ? GREEN_DARK : GREEN,
        color: disabled ? '#9AADA4' : '#FFFFFF',
        border: 'none', borderRadius: 50, padding: '11px 26px',
        fontSize: '0.88rem', fontWeight: 700,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'inherit', transition: 'background 0.15s',
      }}
    >
      {label}
      <ArrowRight style={{ width: 15, height: 15 }} />
    </button>
  );
}

function SubmitBtn({ loading, onClick }: { loading: boolean; onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <button type="button" onClick={onClick} disabled={loading}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: loading ? BORDER : hov ? GREEN_DARK : GREEN,
        color: loading ? '#9AADA4' : '#FFFFFF',
        border: 'none', borderRadius: 50, padding: '11px 28px',
        fontSize: '0.88rem', fontWeight: 700,
        cursor: loading ? 'not-allowed' : 'pointer',
        fontFamily: 'inherit', transition: 'background 0.15s',
      }}
    >
      {loading
        ? <><Loader2 className="animate-spin" style={{ width: 15, height: 15 }} /> Envoi...</>
        : 'Soumettre'}
    </button>
  );
}

// ─── Composant principal ──────────────────────────────────────────────────────
type ContactForm = { nom: string; codePostal: string; telephone: string; email: string };
const EMPTY: ContactForm = { nom: '', codePostal: '', telephone: '', email: '' };

interface DevisTunnelProps {
  /** Active l'étape 0 "Quelle formule ?" (page Maintenance) */
  withFormulaStep?: boolean;
  /** Pré-sélectionne une formule au chargement (id: 'essentiel' | 'pro' | 'entreprise') */
  initialFormule?: FormulaId;
}

export function DevisTunnel({ withFormulaStep = false, initialFormule }: DevisTunnelProps) {
  // Étape : 0 (formule) → 1 (site) → 2 (véhicule) → 3 (coordonnées)
  const [step, setStep]         = useState<0 | 1 | 2 | 3>(withFormulaStep ? 0 : 1);
  const [formule, setFormule]   = useState<FormulaId>(initialFormule ?? '');
  const [siteType, setSiteType] = useState('');
  const [vehicule, setVehicule] = useState('');
  const [contact, setContact]   = useState<ContactForm>(EMPTY);
  const [errors, setErrors]     = useState<Partial<ContactForm>>({});
  const { status, numeroDemande, notice, submitDemande, reset } = useEmailForm();
  const [honeypot, setHoneypot] = useState('');

  // ── Progression ────────────────────────────────────────────────────────────
  const PCT   = withFormulaStep ? [25, 50, 75, 100] : [0, 33, 66, 100];
  const TOTAL = withFormulaStep ? 4 : 3;
  const pct   = PCT[step];
  const stepLabel = withFormulaStep
    ? `Étape ${step + 1} sur ${TOTAL}`
    : `Étape ${step} sur ${TOTAL}`;

  // ── Label affiché pour la formule sélectionnée ─────────────────────────────
  const formuleName = FORMULES.find(f => f.id === formule)?.label ?? formule;

  // ── Form helpers ───────────────────────────────────────────────────────────
  const set = (f: keyof ContactForm) => (v: string) => setContact(c => ({ ...c, [f]: v }));

  const validate = () => {
    const e: Partial<ContactForm> = {};
    if (!contact.nom.trim())          e.nom        = 'Ce champ est requis';
    if (!contact.codePostal.trim())   e.codePostal = 'Ce champ est requis';
    if (!contact.telephone.trim())    e.telephone  = 'Ce champ est requis';
    if (!contact.email.includes('@')) e.email      = 'Adresse email invalide';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const resume = [
      `Type installation : ${siteType}`,
      `Vehicule : ${vehicule}`,
      withFormulaStep && formuleName ? `Formule : ${formuleName}` : '',
    ].filter(Boolean).join(' | ');

    await submitDemande({
      honeypot,
      email: {
        type_demande: 'Installation IRVE',
        client_nom:       contact.nom,
        client_email:     contact.email,
        client_telephone: contact.telephone,
        code_postal:      contact.codePostal,
        details:          resume,
        forfait: formuleName || 'Non applicable',
      },
      backend: {
        type:       'devis',
        nom:        contact.nom,
        telephone:  contact.telephone,
        email:      contact.email,
        codePostal: contact.codePostal,
        message:    resume,
        details: {
          demande:           'Installation IRVE',
          code_postal:       contact.codePostal,
          type_installation: siteType,
          vehicule,
          formule:           withFormulaStep ? formuleName : undefined,
        },
      },
    });
  };

  // ── Confirmation ────────────────────────────────────────────────────────────
  if (status === 'success') {
    return <FormSuccess numeroDemande={numeroDemande} notice={notice} onReset={reset} />;
  }

  // ── Erreur ──────────────────────────────────────────────────────────────────
  if (status === 'error') {
    return <FormError onRetry={reset} />;
  }

  // ── Tunnel ──────────────────────────────────────────────────────────────────
  return (
    <div style={{
      background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 16,
      padding: 'clamp(24px, 5vw, 44px)',
      boxShadow: '0 2px 12px rgba(27,94,56,0.07)',
    }}>
      <ProgressBar pct={pct} stepLabel={stepLabel} />

      <AnimatePresence mode="wait">

        {/* ── Étape 0 — Formule ─────────────────────────────────────────── */}
        {step === 0 && withFormulaStep && (
          <motion.div key="s0"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}
          >
            {/* Bandeau de confirmation si pré-sélectionné */}
            {initialFormule && (
              <div style={{
                marginBottom: 20,
                padding: '12px 16px',
                borderRadius: 10,
                background: GREEN_SOFT,
                borderLeft: `3px solid ${GREEN}`,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" fill={GREEN} />
                  <path d="M5 8.5L7 10.5L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: GREEN }}>
                  Formule <strong>{formuleName}</strong> sélectionnée ✓
                </span>
              </div>
            )}

            <h2 style={{
              fontFamily: 'Bricolage Grotesque, sans-serif',
              fontSize: 'clamp(1.15rem, 2.8vw, 1.45rem)',
              fontWeight: 800, color: TEXT, marginBottom: 20, lineHeight: 1.25,
            }}>
              Quelle formule vous intéresse ?
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {FORMULES.map(f => (
                <RadioCard
                  key={f.id}
                  label={f.label}
                  sub={f.sub}
                  selected={formule === f.id}
                  onClick={() => setFormule(f.id)}
                />
              ))}
            </div>

            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
              <BtnNext
                disabled={!formule}
                onClick={() => setStep(1)}
                label={initialFormule && formule === initialFormule ? 'Continuer' : 'Suivant'}
              />
            </div>
          </motion.div>
        )}

        {/* ── Étape 1 — Type d'installation ────────────────────────────── */}
        {step === 1 && (
          <motion.div key="s1"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}
          >
            <StepRadio
              question="Quel est votre type d'installation ?"
              options={['Maison individuelle', 'Copropriété', 'Entreprise / Parking']}
              value={siteType}
              onChange={setSiteType}
            />
            <div style={{ marginTop: 28, display: 'flex', justifyContent: withFormulaStep ? 'space-between' : 'flex-end', alignItems: 'center' }}>
              {withFormulaStep && <BtnPrev onClick={() => setStep(0)} />}
              <BtnNext disabled={!siteType} onClick={() => setStep(2)} />
            </div>
          </motion.div>
        )}

        {/* ── Étape 2 — Véhicule ───────────────────────────────────────── */}
        {step === 2 && (
          <motion.div key="s2"
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}
          >
            <StepRadio
              question="Possédez-vous un véhicule électrique ?"
              options={["Oui, je l'ai déjà", 'Date de livraison prévue', "C'est un projet"]}
              value={vehicule}
              onChange={setVehicule}
            />
            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <BtnPrev onClick={() => setStep(1)} />
              <BtnNext disabled={!vehicule} onClick={() => setStep(3)} />
            </div>
          </motion.div>
        )}

        {/* ── Étape 3 — Coordonnées ─────────────────────────────────────── */}
        {step === 3 && (
          <motion.div key="s3"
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

            <Honeypot value={honeypot} onChange={setHoneypot} />

            {/* Récap formule sur la page maintenance */}
            {withFormulaStep && formule && (
              <div style={{
                marginBottom: 18, padding: '9px 14px', borderRadius: 8,
                background: GREEN_SOFT, borderLeft: `3px solid ${GREEN}`,
              }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: GREEN }}>
                  Formule {formuleName} sélectionnée ✓
                </span>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <Field label="Nom Prénom *" placeholder="Jean Dupont" autoComplete="name"
                  value={contact.nom} onChange={set('nom')} error={errors.nom} />
              </div>
              <Field label="Code postal *" placeholder="69001" autoComplete="postal-code" inputMode="numeric"
                value={contact.codePostal} onChange={set('codePostal')} error={errors.codePostal} />
              <Field label="Téléphone *" placeholder="06 12 34 56 78" autoComplete="tel"
                value={contact.telephone} onChange={set('telephone')} type="tel" error={errors.telephone} />
              <div style={{ gridColumn: '1 / -1' }}>
                <Field label="Email *" placeholder="jean@exemple.fr" autoComplete="email"
                  value={contact.email} onChange={set('email')} type="email" error={errors.email} />
              </div>
            </div>

            <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <BtnPrev onClick={() => setStep(2)} />
              <SubmitBtn loading={status === 'loading'} onClick={handleSubmit} />
            </div>

            <p style={{ marginTop: 12, fontSize: '0.72rem', color: '#9AADA4', textAlign: 'center' }}>
              Devis gratuit · Réponse sous 24h · Sans engagement
            </p>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
