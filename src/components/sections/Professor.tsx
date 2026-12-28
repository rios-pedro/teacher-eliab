// Formação depende do Eliab (DESIGN.md §8 [PREENCHER]). Preencha a string abaixo
// com a formação real; enquanto vazia, a linha não é publicada (nada inventado).
const FORMACAO = ''

const TIMELINE = [
  { when: 'Aos 12 anos', what: 'Mudei pros Estados Unidos ainda criança.' },
  { when: 'Por 8 anos', what: 'Aprendi inglês vivendo, não decorando apostila.' },
  { when: 'Hoje', what: 'Ensino o inglês que se usa pra conversar de verdade.' },
]

export default function Professor() {
  return (
    <section className="bg-moeda text-ink" aria-labelledby="prof-title">
      <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
        <div className="w-full max-w-[380px]">
          <img
            src="/eliab.webp"
            alt="Eliab Henrique, professor de inglês"
            className="aspect-[4/5] w-full object-cover"
            width={380}
            height={475}
          />
        </div>

        <div>
          <p className="kicker opacity-70">O professor</p>
          <h2 id="prof-title" className="h2 mt-3">
            OITO ANOS
            <br />
            <span className="it">morando nos Estados Unidos</span>
          </h2>

          <p className="body mt-6 text-lg">
            Não aprendi inglês numa sala fechada. Aprendi atravessando a rua,
            pedindo comida, errando e tentando de novo. É esse inglês, o que
            funciona na vida real, que eu passo pra você.
          </p>

          <ol className="mt-8 list-none p-0">
            {TIMELINE.map((t) => (
              <li key={t.when} className="faq-item">
                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="font-anton text-2xl uppercase leading-none sm:w-40 sm:flex-none">
                    {t.when}
                  </span>
                  <span className="text-lg">{t.what}</span>
                </div>
              </li>
            ))}
          </ol>

          {FORMACAO && (
            <p className="mt-6 text-base opacity-80">
              <strong className="font-bold">Formação:</strong> {FORMACAO}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
