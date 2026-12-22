import { useState } from 'react'
import FilmFrame from '../FilmFrame'
import { Cafe, Controle, Reuniao, Mascote } from '../art/Icons'
import type { SVGProps, ReactElement } from 'react'

type Reply = { text: string; comment: string }
type Scene = {
  key: string
  label: string
  Icon: (p: SVGProps<SVGSVGElement>) => ReactElement
  image: string
  alt: string
  pt: string
  en: string
  replies: [Reply, Reply]
}

const SCENES: Scene[] = [
  {
    key: 'cafe',
    label: 'No café',
    Icon: Cafe,
    image: '/scenes/cafe.jpg',
    alt: 'Balcão de uma cafeteria',
    pt: '— O que vai ser hoje?',
    en: '— What can I get you?',
    replies: [
      { text: '“The usual, please.”', comment: 'Boa. Pedido resolvido em três palavras.' },
      { text: '“What do you recommend?”', comment: 'Mandou bem e ainda puxou papo.' },
    ],
  },
  {
    key: 'online',
    label: 'Jogo online',
    Icon: Controle,
    image: '/scenes/gamer.jpg',
    alt: 'Controle de videogame',
    pt: '— Alguém cobre a esquerda?',
    en: '— Can someone cover left?',
    replies: [
      { text: '“I got left!”', comment: 'Rápido e claro. É assim no voice chat.' },
      { text: '“On my way!”', comment: 'Perfeito pra responder sob pressão.' },
    ],
  },
  {
    key: 'reuniao',
    label: 'Reunião',
    Icon: Reuniao,
    image: '/scenes/reuniao.jpg',
    alt: 'Sala de reunião com notebook',
    pt: '— Pode nos atualizar?',
    en: '— Could you give us an update?',
    replies: [
      { text: '“Sure, quick recap:”', comment: 'Começo seguro. O resto vem treinando.' },
      { text: '“Where should I start?”', comment: 'Ganhou tempo e controle da fala.' },
    ],
  },
]

export default function TreineCena() {
  const [active, setActive] = useState(0)
  const [chosen, setChosen] = useState<Record<string, number>>({})
  const scene = SCENES[active]
  const score = Object.keys(chosen).length
  const pick = chosen[scene.key]

  return (
    <section className="bg-bloco" aria-labelledby="treine-title">
      {/* Topo Mata com placar */}
      <div className="bg-mata text-creme">
        <div className="wrap flex items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            <Mascote style={{ width: 56, height: 56 }} aria-hidden="true" />
            <h2 id="treine-title" className="font-anton text-2xl uppercase leading-none sm:text-3xl">
              Treine uma cena
            </h2>
          </div>
          <div className="placar text-moeda" aria-label={`Cenas treinadas: ${score} de 3`}>
            CENAS {score}/3
          </div>
        </div>
      </div>

      <div className="wrap py-12 lg:py-16">
        <p className="body text-lg">
          Travou numa conversa? A gente treina essa cena antes dela acontecer de
          verdade. Escolha onde você quer se virar:
        </p>

        {/* Seletor de cenas */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Cenas">
          {SCENES.map((s, i) => {
            const on = i === active
            const done = chosen[s.key] !== undefined
            return (
              <button
                key={s.key}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(i)}
                className={`inline-flex items-center gap-2 border-2 border-tinta px-4 py-2 font-figtree font-bold transition-[background,color] duration-150 ${
                  on ? 'bg-tinta text-papel' : 'bg-transparent text-tinta hover:bg-tinta/10'
                }`}
              >
                <s.Icon style={{ width: 22, height: 22 }} aria-hidden="true" />
                {s.label}
                {done && <span aria-hidden="true">✓</span>}
              </button>
            )
          })}
        </div>

        {/* Cena ativa */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <FilmFrame
            key={scene.key}
            image={scene.image}
            alt={scene.alt}
            pt={scene.pt}
            en={scene.en}
          />

          <div>
            <p className="kicker text-tinta/70">Como você responde?</p>
            <div className="mt-3 flex flex-col gap-3">
              {scene.replies.map((r, i) => {
                const on = pick === i
                return (
                  <button
                    key={i}
                    onClick={() => setChosen((c) => ({ ...c, [scene.key]: i }))}
                    aria-pressed={on}
                    className={`border-2 border-tinta px-4 py-3 text-left font-figtree text-lg font-semibold transition-[background,color] duration-150 ${
                      on ? 'bg-moeda text-ink' : 'bg-papel/40 hover:bg-papel'
                    }`}
                  >
                    {r.text}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 min-h-[3rem]">
              {pick !== undefined && (
                <p className="flex items-start gap-2 font-figtree font-semibold">
                  <Mascote style={{ width: 28, height: 28, flex: 'none' }} aria-hidden="true" />
                  <span>
                    {scene.replies[pick].comment}{' '}
                    <span className="text-tinta/70">Errar aqui faz parte do jogo.</span>
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
