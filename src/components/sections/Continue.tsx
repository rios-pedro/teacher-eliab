import { WhatsAppButton } from '../ui'
import { WA } from '../../lib/whatsapp'

export default function Continue() {
  return (
    <section id="continue" className="bg-mata text-creme" aria-labelledby="continue-title">
      <div className="wrap flex flex-col items-center py-20 text-center lg:py-28">
        <p className="kicker text-moeda">Fim da demo. Começo de verdade.</p>
        <h2 id="continue-title" className="h2 mt-4">
          CONTINUE<span className="it">?</span>
        </h2>
        <p className="lead mx-auto mt-6 text-creme/90">
          A próxima cena é a sua. Chama o teacher e a gente começa pelo nível em
          que você está.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <WhatsAppButton message={WA.principal}>Sim</WhatsAppButton>
          <WhatsAppButton message={WA.medo} variant="ink">
            Sim, mas com medo
          </WhatsAppButton>
        </div>
      </div>

      <footer className="border-t-2 border-creme/25">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-6 text-sm text-creme/70 sm:flex-row">
          <span className="font-anton text-base uppercase tracking-wide text-creme">
            teacher<span className="text-moeda"> Eliab</span> Henrique
          </span>
          <span>Inglês sem legenda · Aulas com foco em fala</span>
        </div>
      </footer>
    </section>
  )
}
