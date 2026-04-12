import { useState } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID   as string
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY   as string
const TMPL_ADMIN  = import.meta.env.VITE_EMAILJS_TEMPLATE_ADMIN  as string
const TMPL_CLIENT = import.meta.env.VITE_EMAILJS_TEMPLATE_CLIENT as string

export type FormStatus = 'idle' | 'loading' | 'success' | 'error'

export interface EmailParams {
  type_demande:     string
  client_nom:       string
  client_email:     string
  client_telephone: string
  code_postal:      string
  details:          string
  forfait?:         string
  [key: string]:    string | undefined
}

export function useEmailForm() {
  const [status,        setStatus]        = useState<FormStatus>('idle')
  const [numeroDemande, setNumeroDemande] = useState('')

  const generateNumero = (): string => {
    const year = new Date().getFullYear()
    const rand = Math.floor(Math.random() * 9000) + 1000
    return `AYM-${year}-${rand}`
  }

  const getDate = (): string =>
    new Date().toLocaleDateString('fr-FR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })

  /**
   * Envoie 2 emails : un vers l'admin, un vers le client.
   */
  const sendEmails = async (params: EmailParams) => {
    setStatus('loading')

    const numero = generateNumero()
    const date   = getDate()

    const base = {
      ...params,
      forfait:             params.forfait ?? 'Non applicable',
      reply_to:            params.client_email,
      client_whatsapp_raw: (params.client_telephone ?? '').replace(/[\s\-().+]/g, ''),
      numero_demande:      numero,
      date_envoi:          date,
    }

    try {
      // Email 1 → admin (notification interne)
      await emailjs.send(
        SERVICE_ID,
        TMPL_ADMIN,
        { ...base, to_email: 'ayadideveloppement@gmail.com' },
        PUBLIC_KEY,
      )

      // Email 2 → client (confirmation)
      await emailjs.send(
        SERVICE_ID,
        TMPL_CLIENT,
        { ...base, to_email: params.client_email },
        PUBLIC_KEY,
      )

      setNumeroDemande(numero)
      setStatus('success')
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus('error')
    }
  }

  const reset = () => {
    setStatus('idle')
    setNumeroDemande('')
  }

  return { status, numeroDemande, sendEmails, reset }
}
