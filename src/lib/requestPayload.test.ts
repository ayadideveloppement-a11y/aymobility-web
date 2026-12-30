// Test du mapping formulaires → contrat submitRequest.
// Lancer : npm test  (node --test, Node ≥ 22.18 : types TypeScript retirés nativement)
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSubmitRequestPayload, looksLikeBot, normalizeFrenchPhone, MIN_FILL_MS } from './requestPayload.ts';

// Clés de premier niveau acceptées par validate() dans requests.js (type devis).
const ALLOWED = ['type', 'marque', 'pays', 'source', 'langue', 'nom', 'telephone',
  'email', 'ville', 'message', 'website', 'details'];

test('devis maintenance : champs imposés et mapping', () => {
  const p = buildSubmitRequestPayload({
    type: 'devis', nom: '  Jean Dupont ', telephone: '06 12 34 56 78', email: 'jean@exemple.fr',
    codePostal: '69001', message: 'Type de site : Copropriété',
    details: { demande: 'Maintenance IRVE', type_site: 'Copropriété', formule: undefined, urgence: '' },
  });
  assert.ok(p);
  assert.equal(p.marque, 'aymobility');
  assert.equal(p.pays, 'FR');
  assert.equal(p.source, 'site_aymobility');
  assert.equal(p.langue, 'fr');
  assert.equal(p.website, '');
  assert.equal(p.nom, 'Jean Dupont');
  assert.equal(p.telephone, '0612345678');
  assert.equal(p.ville, '69001');
  assert.deepEqual(p.details, { demande: 'Maintenance IRVE', type_site: 'Copropriété' });
  assert.ok(Object.keys(p).every(k => ALLOWED.includes(k)));
});

test('téléphones français normalisés, étrangers refusés (repli e-mail)', () => {
  assert.equal(normalizeFrenchPhone('+33 (0)6 12 34 56 78'), '+33612345678');
  assert.equal(normalizeFrenchPhone('0033 6.12.34.56.78'), '+33612345678');
  assert.equal(normalizeFrenchPhone('+216 20 123 456'), null);
  assert.equal(normalizeFrenchPhone('123'), null);
  assert.equal(buildSubmitRequestPayload({ type: 'devis', nom: 'Jean', telephone: '+32 470 12 34 56', codePostal: '1000' }), null);
});

test('contact sans message refusé, clés de details interdites filtrées', () => {
  assert.equal(buildSubmitRequestPayload({ type: 'contact', nom: 'Jean', telephone: '0612345678', codePostal: '69001' }), null);
  const p = buildSubmitRequestPayload({
    type: 'devis', nom: 'Jean', telephone: '0612345678', codePostal: '69001',
    details: { iban: 'x', moyen_paiement: 'x', '1bad': 'x', ok: 'oui' },
  });
  assert.deepEqual(p?.details, { ok: 'oui' });
  const c = buildSubmitRequestPayload({ type: 'contact', nom: 'Jean', telephone: '0612345678', codePostal: '69001', message: 'Bonjour', details: { a: 'b' } });
  assert.equal(c?.details, undefined);
});

test('longueurs bornées comme le backend', () => {
  const p = buildSubmitRequestPayload({
    type: 'devis', nom: 'x'.repeat(300), telephone: '0612345678', codePostal: '69001',
    message: 'm'.repeat(2000), details: { note: 'n'.repeat(900) },
  });
  assert.equal(p?.nom.length, 120);
  assert.equal(p?.message?.length, 1000);
  assert.equal(p?.details?.note.length, 500);
});

test('anti-spam : champ piège et délai minimal', () => {
  const t0 = 1_000_000;
  assert.equal(looksLikeBot('', t0, t0 + MIN_FILL_MS + 1), false);
  assert.equal(looksLikeBot('http://spam', t0, t0 + 60_000), true);
  assert.equal(looksLikeBot('', t0, t0 + 500), true);
});
