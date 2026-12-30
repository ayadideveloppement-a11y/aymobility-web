import React from 'react'
import { siteConfig } from '../../../config/site.config'

interface Props {
  onRetry: () => void
}

const GREEN = '#1B5E38'

export function FormError({ onRetry }: Props) {
  return (
    <div role="alert" style={{
      background: '#FFFFFF',
      border: '1.5px solid #E2E8E4',
      borderRadius: 16,
      padding: 'clamp(32px, 6vw, 52px)',
      textAlign: 'center',
      boxShadow: '0 2px 12px rgba(27,94,56,0.07)',
    }}>
      <div aria-hidden="true" style={{ fontSize: 48, marginBottom: 16 }}>❌</div>
      <h3 style={{
        fontFamily: 'Bricolage Grotesque, sans-serif',
        fontSize: '1.1rem', fontWeight: 900, color: '#DC2626', marginBottom: 8,
      }}>
        Erreur lors de l'envoi
      </h3>
      <p style={{ fontSize: '0.88rem', color: '#888', marginBottom: 24 }}>
        Contactez-nous directement :
      </p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
        <a
          href={`tel:${siteConfig.phone}`}
          style={{
            background: GREEN, color: '#fff',
            padding: '10px 20px', borderRadius: 50,
            fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none',
          }}
        >
          📞 {siteConfig.phoneDisplay}
        </a>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          style={{
            background: '#25D366', color: '#fff',
            padding: '10px 20px', borderRadius: 50,
            fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none',
          }}
        >
          💬 WhatsApp
        </a>
      </div>
      <button
        type="button"
        onClick={onRetry}
        style={{
          background: 'transparent', border: 'none',
          color: '#999', fontSize: '0.83rem', cursor: 'pointer',
          textDecoration: 'underline', fontFamily: 'inherit',
        }}
      >
        Réessayer
      </button>
    </div>
  )
}
