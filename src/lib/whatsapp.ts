// +55 61 9871-2118 → wa.me/556198712118
// Fallback de 9 dígitos, caso o link não abra: "5561998712118" (ver DESIGN.md §9).
const PHONE = '556198712118'

export function wa(message: string): string {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`
}

export const WA = {
  principal: 'Oi, teacher Eliab! Vi seu site e quero saber das aulas.',
  estudante: 'Oi, teacher! Escolhi o player Estudante. Quero saber das aulas.',
  recomeco: 'Oi, teacher! Escolhi o player Recomeço. Quero voltar a estudar inglês.',
  carreira: 'Oi, teacher! Escolhi o player Carreira. Preciso de inglês para o trabalho.',
  medo: 'Oi, teacher! Quero começar, mas tenho medo de falar. Como funciona?',
} as const
