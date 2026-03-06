import type { FormEvent } from 'react'
import { NeuButton } from '../ui/NeuButton'
import { NeuCard } from '../ui/NeuCard'
import { NeuInput } from '../ui/NeuInput'
import { NeuTextarea } from '../ui/NeuTextarea'

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
}

export function SignupSection() {
  return (
    <section className="section" id="apply">
      <div className="shell">
        <NeuCard className="signup-wrap reveal reveal-delay-1">
          <div className="signup-copy">
            <h2 className="section-title">Ship A Distinct Soft UI Without One-Off CSS.</h2>
            <p className="section-copy">
              Start with a clean token core, then compose from reusable primitives. The result is visually coherent,
              maintainable, and fast to extend.
            </p>

            <div className="status-pills" aria-label="Design system capabilities">
              <span className="status-pill neu-inset-small">AA Contrast Pairings</span>
              <span className="status-pill neu-inset-small">44px+ Touch Targets</span>
              <span className="status-pill neu-inset-small">Keyboard Focus Rings</span>
            </div>
          </div>

          <form className="neu-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <NeuInput id="name" label="Name" name="name" autoComplete="name" placeholder="Silas Miller" required />
              <NeuInput
                id="email"
                type="email"
                label="Email"
                name="email"
                autoComplete="email"
                placeholder="silas@studio.com"
                required
              />
            </div>

            <NeuInput
              id="company"
              label="Studio"
              name="company"
              autoComplete="organization"
              placeholder="Northline Product Lab"
            />

            <NeuTextarea
              id="goals"
              label="What are you redesigning?"
              name="goals"
              placeholder="One page refresh, full component refactor, or a new product surface."
            />

            <NeuButton variant="primary" fullWidth type="submit">
              Request The Starter Pack
            </NeuButton>
          </form>
        </NeuCard>
      </div>
    </section>
  )
}
