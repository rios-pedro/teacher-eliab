import { useState } from 'react'

const FAQ = [
  {
    q: 'Qual nível eu preciso ter pra começar?',
    a: 'Nenhum. Você começa do nível em que está, do zero absoluto ou destravando o que já aprendeu e esqueceu.',
  },
  {
    q: 'Quanto custa?',
    a: 'Os valores o teacher Eliab passa direto no WhatsApp, de acordo com o seu objetivo e a sua rotina.',
  },
  {
    q: 'Com que frequência são as aulas?',
    a: 'Uma aula por semana, com foco em fala. O ritmo a gente ajusta pra caber na sua semana.',
  },
  {
    q: 'E se eu travar na hora de falar?',
    a: 'Travar faz parte. A aula é um lugar seguro pra errar, rir e tentar de novo, sem plateia e sem pressão.',
  },
  {
    q: 'As aulas são online ou presenciais?',
    // Duração e formato dependem do Eliab (DESIGN.md §8). Remetido ao WhatsApp,
    // sem afirmar nada que ainda não foi definido.
    a: 'A gente combina o formato, a duração e o jeito das aulas no WhatsApp, como funcionar melhor pra você.',
  },
]

export default function Duvidas() {
  const [open, setOpen] = useState<Set<number>>(new Set([0]))
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s)
      n.has(i) ? n.delete(i) : n.add(i)
      return n
    })

  return (
    <section className="bg-papel" aria-labelledby="duvidas-title">
      <div className="wrap grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
        <div>
          <p className="kicker text-tinta/70">Dúvidas</p>
          <h2 id="duvidas-title" className="h2 mt-3">
            ANTES <span className="it">de começar</span>
          </h2>
        </div>

        <div>
          {FAQ.map((item, i) => {
            const isOpen = open.has(i)
            return (
              <div key={i} className="faq-item">
                <button
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => toggle(i)}
                >
                  {item.q}
                  <span className="faq-sign" aria-hidden="true">
                    {isOpen ? '–' : '+'}
                  </span>
                </button>
                {isOpen && <p className="faq-a">{item.a}</p>}
              </div>
            )
          })}
          <div className="faq-item" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
