import type { InputHTMLAttributes } from 'react'

interface NeuInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string
  label: string
  hint?: string
}

export function NeuInput({ id, label, hint, className, ...props }: NeuInputProps) {
  return (
    <div className="neu-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} className={['neu-input', className].filter(Boolean).join(' ')} {...props} />
      {hint ? <p className="neu-field-hint">{hint}</p> : null}
    </div>
  )
}
