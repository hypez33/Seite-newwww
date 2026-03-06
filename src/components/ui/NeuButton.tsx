import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

type NeuButtonVariant = 'primary' | 'secondary'

interface NeuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: NeuButtonVariant
  fullWidth?: boolean
}

export function NeuButton({
  children,
  variant = 'secondary',
  fullWidth = false,
  className,
  type = 'button',
  ...props
}: NeuButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'neu-button',
        variant === 'primary' ? 'neu-button--primary' : 'neu-button--secondary',
        fullWidth && 'neu-button--full',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
