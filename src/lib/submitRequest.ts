// Appel HTTP de la fonction Firebase `submitRequest` (onRequest, europe-west1,
// projet bornes-tn-9532b). Pas de SDK Firebase : un simple fetch POST JSON suffit,
// la fonction est HTTP (pas callable) et n'exige ni clé ni authentification.
//
// Tant que VITE_SUBMIT_REQUEST_URL n'est pas défini, isSubmitRequestEnabled() renvoie
// false et aucun appel n'est fait : le site garde son envoi actuel (EmailJS).

import type { SubmitRequestPayload } from './requestPayload';

const RAW_URL = ((import.meta.env.VITE_SUBMIT_REQUEST_URL as string | undefined) ?? '').trim();

// HTTPS obligatoire (http://localhost accepté pour l'émulateur Firebase).
const URL_OK = /^https:\/\/[^\s]+$/.test(RAW_URL) || /^http:\/\/(localhost|127\.0\.0\.1):\d{1,5}\/[^\s]*$/.test(RAW_URL);
export const SUBMIT_REQUEST_URL = URL_OK ? RAW_URL : '';

const TIMEOUT_MS = 10000;

export function isSubmitRequestEnabled(): boolean {
  return SUBMIT_REQUEST_URL !== '';
}

export type SubmitResult =
  | { ok: true; ref: string }
  | { ok: false; reason: 'disabled' | 'network' | 'timeout' | 'invalid' | 'forbidden' | 'rate-limited' | 'server'; status?: number };

/**
 * Envoie la demande au backend commun. Ne lève jamais : renvoie { ok: false, reason }
 * pour que l'appelant bascule sur le repli e-mail.
 * Réponses du backend : 200 { ok: true, ref } ; 400 invalide ; 403 origine non autorisée ;
 * 429 limite (5 demandes / heure / IP) ; 503 indisponible.
 */
export async function submitRequest(payload: SubmitRequestPayload): Promise<SubmitResult> {
  if (!isSubmitRequestEnabled()) return { ok: false, reason: 'disabled' };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(SUBMIT_REQUEST_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      credentials: 'omit',
    });
    if (res.ok) {
      const body = await res.json().catch(() => null);
      if (body && body.ok === true && typeof body.ref === 'string' && body.ref) {
        return { ok: true, ref: body.ref };
      }
      return { ok: false, reason: 'server', status: res.status };
    }
    const reason = res.status === 400 ? 'invalid'
      : res.status === 403 ? 'forbidden'
      : res.status === 429 ? 'rate-limited'
      : 'server';
    return { ok: false, reason, status: res.status };
  } catch (e) {
    return { ok: false, reason: (e as Error)?.name === 'AbortError' ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
  }
}
