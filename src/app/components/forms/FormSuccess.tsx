import React from 'react'
import { siteConfig } from '../../../config/site.config'

interface Props {
  numeroDemande: string
  onReset: () => void
  /** Information complémentaire (ex. demande passée par le repli e-mail). */
  notice?: string
}

const GREEN = '#1B5E38'

export function FormSuccess({ numeroDemande, onReset, notice }: Props) {
  return (
    <div role="status" aria-live="polite" style={{
      background: '#FFFFFF',
      border: '1.5px solid #E2E8E4',
      borderRadius: 16,
      padding: 'clamp(32px, 6vw, 52px)',
      textAlign: 'center',
      boxShadow: '0 2px 12px rgba(27,94,56,0.07)',
    }}>
      <div style={{
        width: 60, height: 60, background: GREEN, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 20px',
      }}>
        <svg width="26" height="26" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 style={{
        fontFamily: 'Bricolage Grotesque, sans-serif',
        fontSize: 'clamp(1.25rem, 3vw, 1.55rem)',
        fontWeight: 900, color: '#1A1A1A', marginBottom: 10,
      }}>
        Demande envoyée !
      </h2>

      <p style={{ color: '#6B7C74', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: 24 }}>
        Nous vous contactons sous <strong>24h ouvrées</strong>.
      </p>

      {notice && (
        <p style={{
          color: '#6B7C74', fontSize: '0.85rem', lineHeight: 1.5, marginBottom: 20,
          background: '#F5F7F6', borderRadius: 10, padding: '10px 14px',
        }}>
          {notice}
        </p>
      )}

      <div style={{
        background: '#E8F5EE', border: '2px solid #A8D5B5',
        borderRadius: 12, padding: '12px 20px',
        display: 'inline-block', marginBottom: 32,
      }}>
        <p style={{ fontSize: '0.65rem', color: '#9AADA4', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
          Votre numéro de demande
        </p>
        <p style={{ fontSize: '1.5rem', fontWeight: 900, color: GREEN, fontFamily: 'monospace', letterSpacing: '0.05em' }}>
          {numeroDemande}
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
        <a
          href={`tel:${siteConfig.phone}`}
          style={{
            background: GREEN, color: '#fff',
            padding: '10px 22px', borderRadius: 50,
            fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none',
          }}
        >
          📞 Nous appeler
        </a>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          style={{
            background: '#25D366', color: '#fff',
            padding: '10px 22px', borderRadius: 50,
            fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none',
          }}
        >
          💬 WhatsApp
        </a>
        <button
          type="button"
          onClick={onReset}
          style={{
            border: `2px solid ${GREEN}`, color: GREEN, background: 'transparent',
            padding: '10px 22px', borderRadius: 50,
            fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'inherit',
          }}
        >
          Nouvelle demande
        </button>
      </div>
    </div>
  )
}
