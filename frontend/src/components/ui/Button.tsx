import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'fill' | 'outline'

interface Props {
  variant?: Variant
  className?: string
  children: ReactNode
  as?: 'button' | 'link' | 'a'
  to?: string
  href?: string
  target?: string
  rel?: string
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

export function Button({
  variant = 'fill',
  className = '',
  children,
  as = 'button',
  to,
  href,
  target,
  rel,
  onClick,
  disabled,
  type = 'button',
}: Props) {
  const cls = `btn btn-${variant}${className ? ' ' + className : ''}`

  if (as === 'link' && to) {
    return <Link to={to} className={cls}>{children}</Link>
  }
  if (as === 'a' && href) {
    return (
      <a href={href} target={target} rel={rel} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
