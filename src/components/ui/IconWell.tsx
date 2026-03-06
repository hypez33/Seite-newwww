import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

type IconTone = 'accent' | 'success'

interface IconWellProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  label: string
  tone?: IconTone
}

export function IconWell({ children, label, tone = 'accent', className, ...props }: IconWellProps) {
  return (
    <div className={cn('icon-well neu-inset-deep', className)} role="img" aria-label={label} {...props}>
      <span className={cn('icon-glyph', tone === 'success' && 'icon-glyph--success')}>{children}</span>
    </div>
  )
}
