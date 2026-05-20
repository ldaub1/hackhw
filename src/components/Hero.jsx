import { Link } from 'react-router-dom'
import Header from './Header'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-gradient-bottom"></div>
      
      <div className="hero-inner">
        <Header />
        
        <div className="hero-main">
          <div className="hero-content">
            <span className="hero-year fade-in">2026</span>
            <h1 className="hero-title pixel-font fade-in">HACKHW</h1>
            <p className="hero-tagline fade-in">
              A 48 hour Game Jam held at Harvard-Westlake School.
            </p>
          </div>
          
          <div className="hero-cta fade-in">
            <Link to="/register" className="btn-register">
              Register to Attend
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
