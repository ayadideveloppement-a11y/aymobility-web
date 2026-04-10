export const siteConfig = {
  name: "AYMOBILITY",
  url: "https://aymobility.fr",

  // Coordonnées
  phone: "+33758704218",
  phoneDisplay: "+33 7 58 70 42 18",
  whatsapp: "33758704218",
  email: "contact@aymobility.fr",
  emailNotification: "ayadideveloppement@gmail.com", // destinataire interne des formulaires

  // Géographie
  zone: "France",
  basedIn: "Lyon",
  zoneLabel: "Basée à Lyon, disponible sur toute la France",

  // Certification
  certification: "Installateur certifié IRVE",

  // Réseaux sociaux
  social: {
    linkedin: "https://www.linkedin.com/company/109426268/",
    instagram: "https://www.instagram.com/aymobility",
    facebook: "https://www.facebook.com/people/Aymobility/61573242870533/",
  },

  // Engagements affichés
  promises: [
    "95% uptime garanti",
    "Intervention < 4h",
    "Monitoring 24h/7j",
    "Devis gratuit sous 24h",
  ],

  // Services proposés
  services: ["Installation IRVE", "Maintenance IRVE"],

  // Devise
  currency: "€",
  languages: ["fr"],
} as const;

export type SiteConfig = typeof siteConfig;
