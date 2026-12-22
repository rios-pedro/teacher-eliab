import { useId, useState } from 'react'

type Props = {
  pt: string
  en: string
  className?: string
  /** Idioma em que a legenda abre. Padrão: inglês (fiel a "inglês sem legenda"). */
  initial?: 'pt' | 'en'
}

/**
 * Legenda PT/EN — o elemento memorável do site.
 * Abre em inglês e, ao toque, troca de idioma. Faixa escura, texto claro
 * (invertido no modo noturno, via tokens --leg-*).
 */
export default function Subtitle({ pt, en, className = '', initial = 'en' }: Props) {
  const [lang, setLang] = useState<'pt' | 'en'>(initial)
  const id = useId()
  const isPt = lang === 'pt'

  return (
    <div className={`legenda ${className}`}>
      <p id={id} className="legenda-text" aria-live="polite">
        {isPt ? pt : en}
      </p>
      <button
        type="button"
        className="legenda-link"
        aria-controls={id}
        onClick={() => setLang(isPt ? 'en' : 'pt')}
      >
        {isPt ? 'Ver em inglês ↔' : 'Ver em português ↔'}
      </button>
    </div>
  )
}
