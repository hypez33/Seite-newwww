import type { TextareaHTMLAttributes } from 'react'

interface NeuTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  id: string
  label: string
  hint?: string
}

export function NeuTextarea({ id, label, hint, className, ...props }: NeuTextareaProps) {
  return (
    <div className="neu-field">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} className={['neu-textarea', className].filter(Boolean).join(' ')} {...props} />
      {hint ? <p className="neu-field-hint">{hint}</p> : null}
    </div>
  )
}
