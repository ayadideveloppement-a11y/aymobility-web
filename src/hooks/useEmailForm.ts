import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { siteConfig } from '../config/site.config'
import { buildSubmitRequestPayload, looksLikeBot, type RequestInput } from '../lib/requestPayload'
import { isSubmitRequestEnabled, submitRequest } from '../lib/submitRequest'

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

export interface DemandeParams {
  /** Paramètres des modèles EmailJS (repli et e-mail de confirmation client). */
  email:    EmailParams
  /** Données pour le backend commun (fonction Firebase submitRequest). */
  backend:  RequestInput
  /** Valeur du champ piège (vide pour un humain). */
  honeypot: string
}

/** Message affiché quand la demande est passée par le repli e-mail. */
export const FALLBACK_NOTICE =
  'Notre service principal est momentanément indisponible : votre demande nous a été transmise par e-mail.'

export function useEmailForm() {
  const [status,        setStatus]        = useState<FormStatus>('idle')
  const [numeroDemande, setNumeroDemande] = useState('')
  const [notice,        setNotice]        = useState('')
  const startedAt = useRef(Date.now())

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

  const templateParams = (params: EmailParams, numero: string) => ({
    ...params,
    forfait:             params.forfait ?? 'Non applicable',
    reply_to:            params.client_email,
    client_whatsapp_raw: (params.client_telephone ?? '').replace(/[\s\-().+]/g, ''),
    numero_demande:      numero,
    date_envoi:          getDate(),
  })

  /** Envoi actuel : e-mail admin puis e-mail de confirmation client (EmailJS). */
  const emailAdminAndClient = async (params: EmailParams, numero: string): Promise<boolean> => {
    const base = templateParams(params, numero)
    try {
      // Email 1 → admin (notification interne)
      await emailjs.send(
        SERVICE_ID,
        TMPL_ADMIN,
        { ...base, to_email: siteConfig.emailNotification },
        PUBLIC_KEY,
      )
      // Email 2 → client (confirmation)
      await emailjs.send(
        SERVICE_ID,
        TMPL_CLIENT,
        { ...base, to_email: params.client_email },
        PUBLIC_KEY,
      )
      return true
    } catch (error) {
      console.error('EmailJS error:', error)
      return false
    }
  }

  /**
   * Envoie 2 emails : un vers l'admin, un vers le client (comportement historique).
   */
  const sendEmails = async (params: EmailParams) => {
    setStatus('loading')
    const numero = generateNumero()
    if (await emailAdminAndClient(params, numero)) {
      setNumeroDemande(numero)
      setStatus('success')
    } else {
      setStatus('error')
    }
  }

  /**
   * Envoi d'une demande :
   * 1. anti-spam (champ piège, délai minimal) : un robot voit un succès, rien n'est envoyé ;
   * 2. si VITE_SUBMIT_REQUEST_URL est défini : backend commun (submitRequest). En cas de
   *    succès, seul l'e-mail de confirmation client part encore par EmailJS (le backend
   *    n'en envoie pas) ; pas de notification admin en double ;
   * 3. sinon, ou si le backend échoue : envoi actuel par EmailJS (admin + client).
   */
  const submitDemande = async ({ email, backend, honeypot }: DemandeParams) => {
    setStatus('loading')
    setNotice('')

    if (looksLikeBot(honeypot, startedAt.current)) {
      setNumeroDemande(generateNumero())
      setStatus('success')
      return
    }

    let attempted = false
    if (isSubmitRequestEnabled()) {
      const payload = buildSubmitRequestPayload(backend)
      if (payload) {
        attempted = true
        const result = await submitRequest(payload)
        if (result.ok) {
          // Confirmation client : non bloquante, la demande est déjà enregistrée.
          emailjs.send(
            SERVICE_ID,
            TMPL_CLIENT,
            { ...templateParams(email, result.ref), to_email: email.client_email },
            PUBLIC_KEY,
          ).catch(error => console.error('EmailJS confirmation error:', error))
          setNumeroDemande(result.ref)
          setStatus('success')
          return
        }
        console.error('submitRequest error:', result)
      }
    }

    // Repli (ou comportement actuel quand le backend n'est pas configuré).
    const numero = generateNumero()
    if (await emailAdminAndClient(email, numero)) {
      if (attempted) setNotice(FALLBACK_NOTICE)
      setNumeroDemande(numero)
      setStatus('success')
    } else {
      setStatus('error')
    }
  }

  const reset = () => {
    setStatus('idle')
    setNumeroDemande('')
    setNotice('')
    startedAt.current = Date.now()
  }

  return { status, numeroDemande, notice, sendEmails, submitDemande, reset }
}
