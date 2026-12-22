const STEPS = [
  {
    n: 1,
    title: 'Você chama no WhatsApp',
    text: 'A gente conversa, vê seu nível e seu objetivo. Sem teste chato.',
  },
  {
    n: 2,
    title: 'Marcamos o horário',
    text: 'Uma aula por semana, no dia que encaixa na sua rotina.',
  },
  {
    n: 3,
    title: 'Você fala desde o início',
    text: 'Nada de só teoria. Fala primeiro, corrige no caminho.',
  },
  {
    n: 4,
    title: 'Vira hábito',
    text: 'Semana após semana, a conversa vai ficando natural.',
  },
]

function Marker({ n }: { n: number }) {
  return (
    <span className="relative z-10 grid h-14 w-14 flex-none place-items-center bg-moeda font-anton text-3xl text-ink">
      {n}
    </span>
  )
}

export default function ComoFunciona() {
  return (
    <section className="bg-bloco" aria-labelledby="como-title">
      <div className="wrap py-16 lg:py-24">
        <p className="kicker text-tinta/70">Como funciona</p>
        <h2 id="como-title" className="h2 mt-3">
          UM PASSO <span className="it">por semana</span>
        </h2>
        <p className="body mt-6 text-lg">
          Uma aula por semana, com foco em fala. O caminho é curto e sempre leva
          pro mesmo lugar: você conversando.
        </p>

        {/* Caminho — vertical no celular, horizontal no desktop */}
        <ol className="road relative mt-12 grid list-none gap-8 p-0 md:grid-cols-4 md:gap-6">
          {/* trilho vertical (mobile) */}
          <span
            aria-hidden="true"
            className="absolute left-[27px] top-7 bottom-7 w-[8px] bg-tinta md:hidden"
          />
          <span
            aria-hidden="true"
            className="road-line-v absolute left-[24px] top-7 bottom-7 w-[2px] md:hidden"
          />
          {/* trilho horizontal (desktop) */}
          <span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-[8px] -translate-y-1/2 bg-tinta md:block"
          />
          <span
            aria-hidden="true"
            className="road-line absolute left-[12.5%] right-[12.5%] top-7 hidden h-[2px] -translate-y-1/2 md:block"
          />

          {STEPS.map((s) => (
            <li key={s.n} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
              <Marker n={s.n} />
              <div className="md:mt-4">
                <h3 className="font-anton text-xl uppercase leading-tight">{s.title}</h3>
                <p className="mt-1 text-base md:mx-auto md:max-w-[22ch]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
