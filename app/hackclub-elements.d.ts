import type { HTMLAttributes, ReactNode } from 'react'

type HcElementProps = HTMLAttributes<HTMLElement> & {
  children?: ReactNode
  [key: `data-${string}`]: string | undefined
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'hc-nav': HcElementProps & {
        'logo-src'?: string
        'logo-alt'?: string
        'logo-href'?: string
        sticky?: boolean
        invert?: boolean
        label?: string
      }
      'hc-button': HcElementProps & {
        slot?: string
        href?: string
        variant?: 'primary' | 'red' | 'secondary' | 'outline' | 'ghost'
        size?: 'sm' | 'md' | 'lg'
        arrow?: boolean
      }
      'hc-email-signup': HcElementProps & {
        'button-label'?: string
        placeholder?: string
        label?: string
        'success-message'?: string
        'invalid-message'?: string
      }
      'hc-footer': HcElementProps & { 'logo-href'?: string }
      'hc-footer-column': HcElementProps & { heading?: string }
      'hc-theme-toggle': HcElementProps & { variant?: string }
      'hc-heading': HcElementProps & { level?: number; size?: string }
      'hc-kicker': HcElementProps & { color?: string }
      'hc-callout': HcElementProps & { tone?: 'note' | 'tip' | 'warning' | 'danger'; heading?: string }
      'hc-container': HcElementProps & { size?: 'default' | 'prose' | 'full' }
      'hc-section': HcElementProps & { tone?: 'default' | 'surface' | 'ink' | 'wash' | 'grid'; compact?: boolean; bleed?: boolean }
      'hc-wave': HcElementProps & { fill?: string; flip?: boolean; line?: boolean }
      'hc-icon': HcElementProps & { glyph?: string; size?: string | number }
    }
  }
}