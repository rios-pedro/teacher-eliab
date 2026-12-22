// Ilustrações próprias — traço 5px, grade 120, pontas arredondadas, sem sombra.
// Desenhos do Eliab: balão, claquete, controle, fita, maleta, café + mascote.
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const base = {
  viewBox: '0 0 120 120',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function Balao(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M18 24h84a8 8 0 0 1 8 8v44a8 8 0 0 1-8 8H58l-24 20v-20H18a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8Z" />
      <path d="M34 46h40M34 62h26" />
    </svg>
  )
}

export function Claquete(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="16" y="48" width="88" height="56" rx="6" />
      <path d="M16 48 L104 36" />
      <path d="M22 47 L30 35 M42 44 L50 32 M62 41 L70 29 M82 38 L90 26" />
      <path d="M16 70h88" />
    </svg>
  )
}

export function Controle(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M40 44h40c18 0 30 14 30 30 0 12-14 18-22 10l-8-8H40l-8 8c-8 8-22 2-22-10 0-16 12-30 30-30Z" />
      <path d="M30 66h18M39 57v18" />
      <circle cx="82" cy="62" r="3.5" />
      <circle cx="94" cy="72" r="3.5" />
    </svg>
  )
}

export function Fita(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="60" cy="60" r="44" />
      <circle cx="60" cy="60" r="12" />
      <circle cx="60" cy="26" r="7" />
      <circle cx="60" cy="94" r="7" />
      <circle cx="26" cy="60" r="7" />
      <circle cx="94" cy="60" r="7" />
    </svg>
  )
}

export function Maleta(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="14" y="40" width="92" height="64" rx="8" />
      <path d="M46 40V30a8 8 0 0 1 8-8h12a8 8 0 0 1 8 8v10" />
      <path d="M14 70h92" />
      <path d="M52 70v8h16v-8" />
    </svg>
  )
}

export function Cafe(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M24 54h58v26a22 22 0 0 1-22 22H46a22 22 0 0 1-22-22V54Z" />
      <path d="M82 60h10a14 14 0 0 1 0 28h-8" />
      <path d="M40 20c-6 6 0 12-6 18M60 18c-6 6 0 12-6 18" />
      <path d="M20 112h66" />
    </svg>
  )
}

export function Reuniao(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="12" y="30" width="72" height="50" rx="6" />
      <path d="M84 46l24-12v44l-24-12" />
      <circle cx="40" cy="50" r="9" />
      <path d="M26 72c2-10 26-10 28 0" />
    </svg>
  )
}

// Mascote discreto (56px no minijogo). Carretel com carinha simples.
export function Mascote(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="24" y="24" width="72" height="72" rx="16" />
      <path d="M60 16v8" />
      <circle cx="60" cy="14" r="4" fill="currentColor" stroke="none" />
      <circle cx="46" cy="56" r="4" fill="currentColor" stroke="none" />
      <circle cx="74" cy="56" r="4" fill="currentColor" stroke="none" />
      <path d="M46 74c6 8 22 8 28 0" />
    </svg>
  )
}

export function ArrowRight(props: P) {
  return (
    <svg {...base} strokeWidth={6} {...props}>
      <path d="M18 60h78M68 34l28 26-28 26" />
    </svg>
  )
}

export function WhatsAppGlyph(props: P) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" {...props}>
      <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.3.7 4.5 1.9 6.4L4 29l7-1.8c1.8 1 3.9 1.5 6 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3Zm0 21.6c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4a9.6 9.6 0 0 1-1.5-5.2C5.6 9.5 10.3 5 16 5s10.4 4.5 10.4 9.9S21.7 24.6 16 24.6Zm5.7-7.4c-.3-.2-1.9-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-1.9-.9-3.1-1.6-4.4-3.7-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.3 4.8 2 .8 2.7.9 3.7.8.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4Z" />
    </svg>
  )
}
