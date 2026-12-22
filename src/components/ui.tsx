import type { ReactNode } from 'react'
import { wa } from '../lib/whatsapp'
import { WhatsAppGlyph } from './art/Icons'

type WAProps = {
  message: string
  children: ReactNode
  variant?: 'moeda' | 'ink'
  className?: string
}

export function WhatsAppButton({ message, children, variant = 'moeda', className = '' }: WAProps) {
  return (
    <a
      className={`btn ${variant === 'ink' ? 'btn--ink' : ''} ${className}`}
      href={wa(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppGlyph aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}

type StickerProps = {
  fill: string // CSS color (token var)
  tilt?: number // graus, até 9
  size?: number
  children: ReactNode
  label?: string
}

export function Sticker({ fill, tilt = -6, size = 96, children, label }: StickerProps) {
  return (
    <span
      className="sticker"
      role="img"
      aria-label={label}
      style={{
        // @ts-expect-error custom prop
        '--fill': fill,
        width: size,
        height: size,
        transform: `rotate(${tilt}deg)`,
      }}
    >
      {children}
    </span>
  )
}
