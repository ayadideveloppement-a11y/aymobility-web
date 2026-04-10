import { siteConfig } from '../config/site.config';
import { tnConfig } from '../config/tn.config';

/**
 * Retourne la config adaptée au domaine courant.
 * - Domaine *.tn  → tnConfig (version tunisienne)
 * - Tout autre    → siteConfig (version France)
 */
export function useSiteConfig() {
  const hostname =
    typeof window !== 'undefined' ? window.location.hostname : '';

  if (hostname.includes('.tn')) {
    return tnConfig;
  }
  return siteConfig;
}
