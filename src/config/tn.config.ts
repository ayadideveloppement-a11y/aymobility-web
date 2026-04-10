import { siteConfig } from './site.config';

// Version tunisienne — champs vides à compléter lors du lancement TN
export const tnConfig = {
  ...siteConfig,
  url: "",               // TODO: domaine .tn à définir
  phone: "",             // TODO: numéro tunisien
  phoneDisplay: "",      // TODO: ex. "+216 XX XXX XXX"
  whatsapp: "",          // TODO: numéro WhatsApp TN sans +
  email: "",             // TODO: email TN
  emailNotification: "", // TODO: email interne TN
  zone: "Tunisie",
  basedIn: "Tunis",
  zoneLabel: "Basée à Tunis, disponible sur toute la Tunisie",
  currency: "DT",
  languages: ["fr", "ar"] as const,
} as const;

export type TnConfig = typeof tnConfig;
