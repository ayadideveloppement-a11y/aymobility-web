// Vercel Serverless Function — endpoint POST /api/contact
//
// TODO: Remplace RESEND_API_KEY dans .env par ta clé
// Obtenir la clé sur resend.com (gratuit jusqu'à 3000 emails/mois)
// Dans .env.local : RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
//
// Déploiement : fonctionne automatiquement sur Vercel.
// En local : utilise `vercel dev` ou remplace par un mock.

import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const NOTIFY_EMAIL = 'ayadideveloppement@gmail.com';
const FROM_EMAIL   = 'AYMOBILITY <noreply@aymobility.com>';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, whatsapp, company, service, nombreBornes, message } = req.body ?? {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Champs obligatoires manquants.' });
  }

  try {
    // ── Email interne (notification prospect) ────────────────────────────────
    await resend.emails.send({
      from: FROM_EMAIL,
      to: NOTIFY_EMAIL,
      subject: `[AYMOBILITY] Nouveau contact — ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#1A5C2A;">Nouveau message reçu</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px;font-weight:bold;width:160px;">Nom</td><td style="padding:8px;">${name}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px;font-weight:bold;">Email</td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Téléphone</td><td style="padding:8px;">${phone || '—'}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px;font-weight:bold;">WhatsApp</td><td style="padding:8px;">${whatsapp || '—'}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Entreprise</td><td style="padding:8px;">${company || '—'}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px;font-weight:bold;">Service</td><td style="padding:8px;">${service || '—'}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Nombre de bornes</td><td style="padding:8px;">${nombreBornes || '—'}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px;font-weight:bold;vertical-align:top;">Message</td><td style="padding:8px;">${message}</td></tr>
          </table>
        </div>
      `,
    });

    // ── Email de confirmation au client ───────────────────────────────────────
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'Votre demande a bien été reçue — AYMOBILITY',
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#1A5C2A;">Bonjour ${name},</h2>
          <p>Nous avons bien reçu votre demande et vous recontacterons sous <strong>24 heures</strong>.</p>
          <p>En cas d'urgence, vous pouvez nous joindre directement :</p>
          <p>
            📞 <a href="tel:+33758704218">+33 7 58 70 42 18</a><br/>
            📧 <a href="mailto:contact@aymobility.com">contact@aymobility.com</a>
          </p>
          <p style="margin-top:24px;color:#666;font-size:14px;">
            — L'équipe AYMOBILITY<br/>
            Installateur certifié IRVE · Basé à Lyon, disponible sur toute la France
          </p>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('[api/contact] Erreur Resend :', err);
    return res.status(500).json({ error: "Erreur lors de l'envoi. Veuillez réessayer." });
  }
}
