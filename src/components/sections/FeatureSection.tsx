import type { ReactNode } from 'react'
import { IconWell } from '../ui/IconWell'
import { NeuCard } from '../ui/NeuCard'

interface Feature {
  title: string
  description: string
  tone: 'accent' | 'success'
  icon: ReactNode
}

const features: Feature[] = [
  {
    title: 'Centralized Token DNA',
    description:
      'Colors, radii, typography, and shadow recipes are defined once and reused everywhere so depth and spacing remain coherent as the system grows.',
    tone: 'accent',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="14" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="13" width="7" height="7" rx="1.5" />
        <rect x="14" y="13" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: 'Composed Depth Layers',
    description:
      'Cards, icon wells, and buttons combine extruded and inset surfaces to create convincing physical hierarchy without borders or noisy visual tricks.',
    tone: 'accent',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3 4 7l8 4 8-4-8-4Z" />
        <path d="m4 12 8 4 8-4" />
        <path d="m4 17 8 4 8-4" />
      </svg>
    ),
  },
  {
    title: 'Accessible By Default',
    description:
      'Readable text contrast, visible keyboard focus rings, and touch-friendly hit areas ensure the tactile style remains usable across devices and input methods.',
    tone: 'success',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
  },
]

export function FeatureSection() {
  return (
    <section className="section" id="features">
      <div className="shell">
        <div className="section-heading reveal">
          <h2 className="section-title">Soft Components, Strong Architecture.</h2>
          <p className="section-copy">
            The system is built from reusable primitives so visual depth stays consistent while new screens and flows can
            be assembled quickly.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <NeuCard
              key={feature.title}
              className={`feature-card reveal reveal-delay-${Math.min(index + 1, 3)}`}
              hoverable
            >
              <IconWell label={feature.title} tone={feature.tone}>
                {feature.icon}
              </IconWell>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </NeuCard>
          ))}
        </div>
      </div>
    </section>
  )
}
