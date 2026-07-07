import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import ModernGentleman from './components/ModernGentleman'
import WhyDiavo from './components/WhyDiavo'
import Collection from './components/Collection'
import Craftsmanship from './components/Craftsmanship'
import Experience from './components/Experience'
import Stories from './components/Stories'
import Trust from './components/Trust'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Navbar />
      <Hero />
      <Philosophy />
      <ModernGentleman />
      <WhyDiavo />
      <Collection />
      <Craftsmanship />
      <Experience />
      <Stories />
      <Trust />
      <FinalCTA />
      <Footer />
    </div>
  )
}
