import React from 'react'

interface Props {
  value: string
  onChange: (v: string) => void
}

// Champ piège anti-spam : hors écran (pas display:none, que certains robots ignorent),
// masqué aux lecteurs d'écran (aria-hidden) et retiré de l'ordre de tabulation.
// Nom volontairement peu « autoremplissable » pour éviter les faux positifs.
export function Honeypot({ value, onChange }: Props) {
  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}
    >
      <label>
        Ne pas remplir ce champ
        <input
          type="text"
          name="ay_hp_field"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={e => onChange(e.target.value)}
        />
      </label>
    </div>
  )
}
