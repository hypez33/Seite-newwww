import type { HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface NeuCardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean
}

export function NeuCard({ hoverable = false, className, children, ...props }: NeuCardProps) {
  return (
    <div className={cn('neu-card', hoverable && 'neu-card--hoverable', className)} {...props}>
      {children}
    </div>
  )
}
