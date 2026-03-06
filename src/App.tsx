import { Header } from './components/layout/Header'
import { FeatureSection } from './components/sections/FeatureSection'
import { HeroSection } from './components/sections/HeroSection'
import { SignupSection } from './components/sections/SignupSection'

function App() {
  return (
    <div className="app-root">
      <Header />

      <main>
        <HeroSection />
        <FeatureSection />
        <SignupSection />
      </main>

      <footer className="site-footer shell">Built with React, TypeScript, and a tokenized Neumorphism system.</footer>
    </div>
  )
}

export default App
