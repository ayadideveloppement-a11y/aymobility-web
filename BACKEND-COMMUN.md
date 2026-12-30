# Formulaires → backend commun (`submitRequest`)

Les demandes des tunnels du site sont envoyées à la fonction Firebase `submitRequest`
(backend commun AYMOBILITY / Borne4Me). Elles arrivent alors dans la console admin partagée.
EmailJS reste en place comme **repli**.

> **État au 30/12/2026 : la fonction n'est pas encore déployée (déploiement prévu en janvier).**
> Tant que `VITE_SUBMIT_REQUEST_URL` n'est pas défini, le site fonctionne **exactement comme avant** :
> envoi EmailJS (e-mail admin + confirmation client), aucun appel au backend.

## Ce qui change

| Fichier | Rôle |
|---|---|
| `src/lib/requestPayload.ts` | Mapping pur des formulaires vers le contrat `submitRequest` + anti-spam (testé). |
| `src/lib/submitRequest.ts` | Appel `fetch` POST JSON, délai max 10 s, ne lève jamais d'exception. |
| `src/hooks/useEmailForm.ts` | Nouvelle méthode `submitDemande` : anti-spam → backend → repli EmailJS. `sendEmails` est conservée. Le destinataire admin vient de `siteConfig.emailNotification` (même valeur qu'avant). |
| `src/app/components/DevisTunnel.tsx` | Branché sur `submitDemande` (page Contact). |
| `src/app/components/MaintenanceTunnel.tsx` | Branché sur `submitDemande` (page Maintenance). |
| `src/app/components/forms/Honeypot.tsx` | Champ piège, invisible et ignoré par les lecteurs d'écran. |
| `src/app/components/forms/FormSuccess.tsx` / `FormError.tsx` | Message de repli (`notice`), `role="status"` / `role="alert"`. |
| `.env.example` | Variables documentées (aucune valeur secrète). |

Les champs des tunnels ont aussi des libellés reliés (`htmlFor`/`id`), `aria-invalid`,
`aria-describedby` vers l'erreur et `autocomplete` (nom, code postal, téléphone, e-mail).

`api/contact.ts` (Resend) n'est appelé par aucun formulaire aujourd'hui. Il n'est pas modifié.

### Contrat utilisé (branche `astra/H1-backend-commun` de borneTN, `firebase/functions/requests.js`)

- Fonction **HTTP** `onRequest`, région `europe-west1`, projet `bornes-tn-9532b`. Ce n'est pas un callable, donc **pas de SDK Firebase** : un simple `fetch`.
- `POST`, `Content-Type: application/json`. CORS autorisé seulement pour `https://aymobility.com`, `https://www.aymobility.com` (et les domaines Borne4Me).
- Corps envoyé : `type: "devis"`, `marque: "aymobility"`, `pays: "FR"`, `source: "site_aymobility"`, `langue: "fr"`,
  `nom`, `telephone` (format français obligatoire), `email`, `ville`, `message`, `website: ""` (piège), `details`.
- Réponses : `200 {ok:true, ref}` ; `400` invalide ; `403` origine refusée ; `429` plus de 5 demandes par heure et par IP ; `503` indisponible.
- Enregistrement : collection Firestore **`leads`** (numéro `B4M-AAAA-NNNNNN`), `statut: "nouveau"`.

### Mapping

| Formulaire | Backend |
|---|---|
| Nom Prénom | `nom` |
| Téléphone | `telephone` (espaces, points, tirets, `(0)` retirés) |
| Email | `email` |
| Code postal | `ville` (le site ne demande pas la ville) + `details.code_postal` |
| Résumé des réponses (le même que dans l'e-mail) | `message` |
| Réponses du tunnel | `details` : `demande` (« Installation IRVE » / « Maintenance IRVE »), `type_installation`, `vehicule`, `formule`, `type_site`, `nombre_bornes`, `marque_bornes`, `contrat`, `urgence` |

Pas de mode `produit` dans le DevisTunnel actuel. Pas de case de consentement dans les formulaires,
et le contrat n'a pas de champ prévu pour (toute clé inconnue est refusée) : rien n'est envoyé à ce sujet.

### Règles d'envoi

1. **Anti-spam** : si le champ piège est rempli, ou si l'envoi arrive moins de 3 s après l'affichage du tunnel, un succès est affiché et rien n'est envoyé. Ce contrôle s'applique aussi quand le backend n'est pas configuré. Un humain ne remplit pas le piège, et un tunnel de 4 à 6 étapes prend plus de 3 s.
2. **Backend** (seulement si `VITE_SUBMIT_REQUEST_URL` est défini et si le téléphone est français) :
   en cas de succès, le numéro affiché est la référence du backend. Rien ne part par EmailJS : le backend (mailer H2, Resend) envoie l'alerte admin à contact@aymobility.com et la confirmation au client s'il a laissé son e-mail. Référence affichée : `AYM-AAAA-NNNNNN`.
3. **Repli** : sur toute erreur (réseau, délai, 400, 403, 429, 5xx) ou un téléphone non français, l'envoi EmailJS actuel est fait (admin + client).
   L'utilisateur voit le succès avec la mention « Notre service principal est momentanément indisponible : votre demande nous a été transmise par e-mail. »
   Le repli couvre aussi les erreurs 400, 403 et 429, et pas seulement le réseau et les 5xx : sinon la demande serait perdue.
   Si EmailJS échoue aussi, l'écran d'erreur actuel s'affiche (téléphone et WhatsApp depuis `site.config.ts`).

## Variable d'environnement à créer dans Vercel

- `VITE_SUBMIT_REQUEST_URL` (Production, et Preview si besoin). **À créer seulement après le déploiement de la fonction.**
  Valeur attendue : voir `.env.example`. C'est une variable de build (`VITE_`) : il faut **redéployer** le site pour qu'elle soit prise en compte.

## Comment tester

Tests automatiques du mapping (aucune dépendance ajoutée, Node ≥ 22.18) :

```bash
npm test
```

À la main :

1. **Sans la variable** : `npm run dev`, puis remplir un tunnel. L'onglet Réseau montre seulement des appels EmailJS, comme avant.
2. **Avec l'émulateur Firebase** (dans borneTN : `firebase emulators:start`). L'émulateur accepte l'origine `http://localhost:*`.
   Dans `.env.local` : `VITE_SUBMIT_REQUEST_URL=http://localhost:5001/bornes-tn-9532b/europe-west1/submitRequest`, puis `npm run dev`.
   Envoyer un tunnel : le succès affiche une référence `B4M-…` et un document apparaît dans Firestore **`leads`** (UI de l'émulateur), avec `marque: "aymobility"` et `source: "site_aymobility"`.
3. **Repli** : mettre une URL injoignable (ex. `https://localhost:1/x`). Le succès s'affiche avec la mention de repli, et les e-mails EmailJS partent.
4. **En production** (après le déploiement) : envoyer un tunnel depuis `https://aymobility.com`, puis vérifier la demande dans la console admin / Firestore `leads`.
   Une URL Preview `*.vercel.app` reçoit une 403 (CORS) : elle passe donc toujours par le repli.

## Points à vérifier au déploiement

- **Domaine** : réglé, le site utilise `aymobility.com` partout (site.config, balises SEO, sitemap, robots). Le backend accepte `aymobility.com` et `www.aymobility.com`.
  Si le site est servi sur `.fr`, toutes les demandes partiront en repli : il faut ajouter le domaine dans `origins` (`requests.js`).
- **Notification admin** : `onLeadCreated` n'envoie pas de push quand `statut` est présent, ce qui est le cas des demandes H1 (« gérées par le mailer », absent de la branche).
  Avant d'activer la variable, il faut vérifier que la console ou le mailer prévient bien l'équipe. Sinon, plus aucun e-mail admin n'arrivera pour les demandes enregistrées.
- La référence affichée au client aura le préfixe `B4M-`, même sur le site AYMOBILITY (choix du backend).
- `submitRequest` n'accepte que des téléphones français : les autres numéros passent toujours par EmailJS.

## Revenir en arrière

- **Immédiat, sans code** : supprimer `VITE_SUBMIT_REQUEST_URL` dans Vercel, puis redéployer. Le site revient à l'envoi EmailJS seul.
- **Complet** : `git revert` du commit (ou de la fusion) de cette PR.
