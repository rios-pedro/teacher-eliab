import { WhatsAppButton } from '../ui'
import { WA } from '../../lib/whatsapp'
import { Balao, Fita, Maleta } from '../art/Icons'
import type { SVGProps, ReactElement } from 'react'

type Player = {
  key: string
  name: string
  line: string
  desc: string
  color: string
  message: string
  Icon: (p: SVGProps<SVGSVGElement>) => ReactElement
}

const PLAYERS: Player[] = [
  {
    key: 'estudante',
    name: 'Estudante',
    line: 'Tô começando agora.',
    desc: 'Nunca falou inglês de verdade? A gente parte do zero sem vergonha e sem enrolação.',
    color: 'var(--color-azul)',
    message: WA.estudante,
    Icon: Balao,
  },
  {
    key: 'recomeco',
    name: 'Recomeço',
    line: 'Já estudei, mas travei.',
    desc: 'Entende quase tudo e emperra na hora de falar? Vamos destravar a sua fala.',
    color: 'var(--color-coral)',
    message: WA.recomeco,
    Icon: Fita,
  },
  {
    key: 'carreira',
    name: 'Carreira',
    line: 'Preciso pro trabalho.',
    desc: 'Reunião, entrevista, cliente de fora. Inglês profissional sem soar decorado.',
    color: 'var(--color-folha)',
    message: WA.carreira,
    Icon: Maleta,
  },
]

export default function Players() {
  return (
    <section className="bg-papel" aria-labelledby="players-title">
      <div className="wrap pb-10 pt-16 lg:pt-24">
        <p className="kicker text-tinta/70">Dois toques pra começar</p>
        <h2 id="players-title" className="h2 mt-3">
          ESCOLHA <span className="it">seu player</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {PLAYERS.map((p) => (
          <div key={p.key} className="player" style={{ background: p.color }}>
            <p.Icon className="h-24 w-24" aria-hidden="true" />
            <h3 className="mt-6 font-anton text-4xl uppercase leading-none">{p.name}</h3>
            <p className="mt-2 font-fraunces text-xl font-semibold italic">{p.line}</p>
            <p className="mt-4 flex-1 text-lg">{p.desc}</p>
            <WhatsAppButton message={p.message} variant="ink" className="mt-6 self-start">
              Jogar como {p.name}
            </WhatsAppButton>
          </div>
        ))}
      </div>
    </section>
  )
}
