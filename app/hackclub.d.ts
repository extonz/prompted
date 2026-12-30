import type { DetailedHTMLProps, HTMLAttributes, ReactNode } from 'react'

type HackClubElementProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  children?: ReactNode
  slot?: string
  sticky?: boolean
  invert?: boolean
  'logo-href'?: string
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'hc-nav': HackClubElementProps
      'hc-footer': HackClubElementProps
      'hc-footer-column': HackClubElementProps & { heading?: string }
    }
  }
}
