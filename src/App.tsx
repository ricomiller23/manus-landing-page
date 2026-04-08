import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Values from './components/Values'
import Process from './components/Process'
import Transformation from './components/Transformation'
import Audience from './components/Audience'
import Rationale from './components/Rationale'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream selection:bg-black selection:text-cream overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Values />
        <Process />
        <Transformation />
        <Audience />
        <Rationale />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
