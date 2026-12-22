import type { ReactNode } from 'react'
import Subtitle from './Subtitle'

type Props = {
  pt: string
  en: string
  /** Foto de fundo da cena (ex.: /scenes/cafe.jpg). Sem ela, usa `icon`. */
  image?: string
  alt?: string
  icon?: ReactNode
}

/** Quadro de filme: faixa preta em cima, cena no meio, legenda na base. */
export default function FilmFrame({ pt, en, image, alt = '', icon }: Props) {
  return (
    <figure className="film m-0">
      <div className="film-bar" />
      <div className="film-scene">
        {image ? (
          <>
            <img className="film-img" src={image} alt={alt} loading="lazy" />
            <div className="film-tint" aria-hidden="true" />
          </>
        ) : (
          icon
        )}
      </div>
      <Subtitle pt={pt} en={en} />
    </figure>
  )
}
