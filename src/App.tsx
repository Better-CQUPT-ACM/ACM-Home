import { useCallback, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { EventsSection } from './components/EventsSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { HonorsSection } from './components/HonorsSection'
import { IntroSplash } from './components/IntroSplash'
import { JoinSection } from './components/JoinSection'
import { Navbar } from './components/Navbar'
import { RoadmapSection } from './components/RoadmapSection'

export function App() {
  const [introDone, setIntroDone] = useState(false)

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  return (
    <div className={`app-shell ${introDone ? 'is-entered' : 'is-loading'}`}>
      {!introDone && <IntroSplash onComplete={handleIntroComplete} />}
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <RoadmapSection />
        <HonorsSection />
        <EventsSection />
        <JoinSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
