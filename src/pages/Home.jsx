import { useScrollReveal } from '../hooks/useScrollReveal'
import Hero from '../components/Hero'
import Sponsor from '../components/Sponsor'
import Schedule from '../components/Schedule'
import FAQs from '../components/FAQs'
import Contact from '../components/Contact'
import './Home.css'

function Home() {
  useScrollReveal()
  
  return (
    <div className="home">
      <Hero />
      <Sponsor />
      <Schedule />
      <FAQs />
      <Contact />
    </div>
  )
}

export default Home
