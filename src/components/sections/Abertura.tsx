import { WhatsAppButton, Sticker } from '../ui'
import FilmFrame from '../FilmFrame'
import { WA } from '../../lib/whatsapp'
import { Balao, Claquete } from '../art/Icons'

export default function Abertura() {
  return (
    <section className="bg-mata text-creme" aria-labelledby="hero-title">
      <header className="wrap flex items-center justify-between py-5">
        <a href="#top" className="font-anton text-xl tracking-wide uppercase no-underline">
          teacher<span className="text-moeda"> Eliab</span>
        </a>
        <a
          href={`#continue`}
          className="kicker no-underline opacity-80 hover:opacity-100 hidden sm:inline"
        >
          Aulas de inglês · fala primeiro
        </a>
      </header>

      <div className="wrap grid items-center gap-10 pb-16 pt-4 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-24">
        <div>
          <p className="kicker mb-5 text-moeda">Inglês que sai da legenda</p>
          <h1 id="hero-title" className="h1">
            INGLÊS
            <br />
            <span className="tag">sem legenda.</span>
          </h1>

          <p className="lead mt-7">
            Aulas com foco em fala. Comece do nível em que você está e treine o
            inglês que roda fora da legenda.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <WhatsAppButton message={WA.principal}>Chamar o teacher</WhatsAppButton>

            <div className="flex items-center gap-2" aria-hidden="false">
              <Sticker fill="var(--color-azul)" tilt={-7} size={76} label="Balão de conversa">
                <Balao />
              </Sticker>
              <Sticker fill="var(--color-coral)" tilt={6} size={76} label="Claquete">
                <Claquete />
              </Sticker>
            </div>
          </div>
        </div>

        <div className="w-full">
          <FilmFrame
            image="/scenes/cafe.jpg"
            alt="Interior aconchegante de uma cafeteria"
            pt="Um café, e a gente já começa a conversar."
            en="A coffee, and we start talking right away."
          />
        </div>
      </div>
    </section>
  )
}
