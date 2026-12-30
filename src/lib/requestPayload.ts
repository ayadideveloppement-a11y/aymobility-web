// Mapping pur (sans React ni import.meta.env) des formulaires du site vers le
// contrat de la fonction Firebase `submitRequest` (backend commun AYMOBILITY / Borne4Me).
// Contrat lu dans borneTN, branche astra/H1-backend-commun, firebase/functions/requests.js.
// Testé par src/lib/requestPayload.test.ts (`npm test`).

/** Clés de premier niveau acceptées par le backend (toute autre clé => 400). */
export interface SubmitRequestPayload {
  type: 'devis' | 'contact';
  marque: 'aymobility';
  pays: 'FR';
  source: 'site_aymobility';
  langue: 'fr';
  nom: string;
  telephone: string;
  email?: string;
  ville: string;
  message?: string;
  /** Champ piège : toujours vide pour un envoi légitime. */
  website: '';
  /** Uniquement pour type 'devis' : objet plat de chaînes (≤ 4 Ko). */
  details?: Record<string, string>;
}

/** Données saisies, communes aux tunnels du site. */
export interface RequestInput {
  type: 'devis' | 'contact';
  nom: string;
  telephone: string;
  email?: string;
  /** Le site ne demande que le code postal : il sert de `ville` côté backend. */
  codePostal: string;
  message?: string;
  /** Réponses du tunnel, ex. { demande: 'Maintenance IRVE', urgence: '...' }. */
  details?: Record<string, string | undefined | null | false>;
}

// Mêmes bornes que le backend.
const MAX_NOM = 120;
const MAX_VILLE = 80;
const MAX_MESSAGE = 1000;
const MAX_DETAIL = 500;
// Le backend refuse les clés de details qui évoquent un paiement.
const DETAIL_KEY = /^[\p{L}][\p{L}\d _-]{0,49}$/u;
const FORBIDDEN_KEY = /card|carte|iban|bank|banque|cvv|cvc|cryptogram|paiement|payment|constructor|prototype/i;

/**
 * Normalise un numéro français comme le backend : retire espaces, points, tirets,
 * parenthèses et le « (0) » de « +33 (0)6… ». Renvoie null si le numéro n'est pas
 * un numéro français accepté par le backend (dans ce cas, on passe par le repli).
 */
export function normalizeFrenchPhone(raw: string): string | null {
  const n = raw.trim().replace(/\(0\)/g, '').replace(/[\s.()-]/g, '').replace(/^00/, '+');
  return /^(?:\+33|0)[1-9]\d{8}$/.test(n) ? n : null;
}

function clip(v: string, max: number): string {
  const t = v.trim();
  return t.length > max ? t.slice(0, max) : t;
}

/**
 * Construit le corps JSON attendu par `submitRequest`.
 * Renvoie null si les données ne peuvent pas être acceptées par le backend
 * (téléphone non français, nom trop court…) : l'appelant utilise alors le repli e-mail.
 */
export function buildSubmitRequestPayload(input: RequestInput): SubmitRequestPayload | null {
  const telephone = normalizeFrenchPhone(input.telephone);
  const nom = clip(input.nom, MAX_NOM);
  const ville = clip(input.codePostal, MAX_VILLE);
  if (!telephone || nom.length < 2 || !ville) return null;

  const payload: SubmitRequestPayload = {
    type: input.type,
    marque: 'aymobility',
    pays: 'FR',
    source: 'site_aymobility',
    langue: 'fr',
    nom,
    telephone,
    ville,
    website: '',
  };

  const email = (input.email ?? '').trim();
  if (email) payload.email = email;

  const message = clip(input.message ?? '', MAX_MESSAGE);
  if (message) payload.message = message;
  if (input.type === 'contact' && !message) return null; // message obligatoire pour un contact

  if (input.type === 'devis' && input.details) {
    const details: Record<string, string> = {};
    for (const [key, value] of Object.entries(input.details)) {
      if (typeof value !== 'string' || !value.trim()) continue;
      if (!DETAIL_KEY.test(key) || FORBIDDEN_KEY.test(key)) continue;
      details[key] = clip(value, MAX_DETAIL);
    }
    if (Object.keys(details).length) payload.details = details;
  }
  return payload;
}

/** Délai minimal (ms) entre l'affichage du formulaire et l'envoi : en dessous, c'est un robot. */
export const MIN_FILL_MS = 3000;

/** Anti-spam léger : champ piège rempli ou envoi trop rapide. */
export function looksLikeBot(honeypot: string, startedAt: number, now: number = Date.now()): boolean {
  return honeypot.trim() !== '' || now - startedAt < MIN_FILL_MS;
}
