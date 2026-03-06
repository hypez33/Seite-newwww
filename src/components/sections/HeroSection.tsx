import { NeuButton } from '../ui/NeuButton'

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function HeroSection() {
  return (
    <section className="section">
      <div className="shell hero-grid">
        <div className="hero-copy reveal">
          <div className="eyebrow neu-extruded-small">
            <span className="eyebrow-dot" aria-hidden="true" />
            Neumorphism System
          </div>

          <h1 className="hero-title">Interfaces Carved Into a Single Soft Surface.</h1>

          <p className="hero-subtext">
            A cool-grey Soft UI kit built around dual-shadow physics, deep inset wells, and tactile motion. Every element
            feels molded from the same material, with accessible contrast and responsive behavior baked in.
          </p>

          <div className="hero-actions reveal reveal-delay-1">
            <NeuButton variant="primary" onClick={() => scrollTo('apply')}>
              Start With The Kit
            </NeuButton>
            <NeuButton variant="secondary" onClick={() => scrollTo('features')}>
              View Components
            </NeuButton>
          </div>
        </div>

        <div className="hero-visual reveal reveal-delay-2">
          <div className="hero-image-shell">
            <span className="hero-image-ring hero-image-ring--outer neu-extruded-small" aria-hidden="true" />
            <span className="hero-image-ring hero-image-ring--inner neu-inset-small" aria-hidden="true" />
            <div className="hero-image-frame neu-extruded">
              <div className="hero-image-well neu-inset">
                <img
                  className="hero-image"
                  src="https://images.unsplash.com/photo-1732698476659-2e5336bae219?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&w=1600"
                  alt="Abstrakte weiche Wellenstruktur in hellem Grau."
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="float-chip chip-one neu-extruded-small">
            <strong>Dual Shadows</strong>
            <span>Top-left light, lower-right depth</span>
          </div>

          <div className="float-chip chip-two neu-extruded-small">
            <strong>300ms Motion</strong>
            <span>Smooth hover and press transitions</span>
          </div>
        </div>
      </div>
    </section>
  )
}
