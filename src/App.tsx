import { useEffect, useRef, useState } from 'react'
import Abertura from './components/sections/Abertura'
import TreineCena from './components/sections/TreineCena'
import Professor from './components/sections/Professor'
import Players from './components/sections/Players'
import ComoFunciona from './components/sections/ComoFunciona'
import Duvidas from './components/sections/Duvidas'
import Continue from './components/sections/Continue'
import { WhatsAppButton } from './components/ui'
import { WA } from './lib/whatsapp'

export default function App() {
  const heroRef = useRef<HTMLDivElement>(null)
  const finalRef = useRef<HTMLDivElement>(null)
  const [pastHero, setPastHero] = useState(false)
  const [atFinal, setAtFinal] = useState(false)

  useEffect(() => {
    const hero = heroRef.current
    const final = finalRef.current
    if (!hero || !final) return
    const o1 = new IntersectionObserver(
      ([e]) => setPastHero(!e.isIntersecting),
      { rootMargin: '-40% 0px 0px 0px' },
    )
    const o2 = new IntersectionObserver(([e]) => setAtFinal(e.isIntersecting), {
      threshold: 0.15,
    })
    o1.observe(hero)
    o2.observe(final)
    return () => {
      o1.disconnect()
      o2.disconnect()
    }
  }, [])

  const showDock = pastHero && !atFinal

  return (
    <div id="top">
      <main>
        <div ref={heroRef}>
          <Abertura />
        </div>
        <TreineCena />
        <Professor />
        <Players />
        <ComoFunciona />
        <Duvidas />
        <div ref={finalRef}>
          <Continue />
        </div>
      </main>

      {/* Botão flutuante — só no celular, some na tela final */}
      {showDock && (
        <div className="wa-dock md:hidden">
          <WhatsAppButton message={WA.principal}>Chamar o teacher no WhatsApp</WhatsAppButton>
        </div>
      )}
    </div>
  )
}
