import './Sponsor.css'
import ngLogo from '../assets/NGblack_white.png'
import wolframLogo from '../assets/wolfram-corporate-logo-horz-lg.png'

function Sponsor() {
  return (
    <section className="sponsor">
      <div className="sponsor-gradient-top"></div>
      <div className="sponsor-gradient-bottom"></div>
      
      <div className="sponsor-content">
        <h2 className="sponsor-heading pixel-font reveal">
          THANK YOU TO OUR SPONSORS
        </h2>
        <div className="sponsor-logos reveal delay-2">
          <div className="sponsor-logo">
            <img 
              src={ngLogo} 
              alt="NG Logo" 
              className="ng-logo-img"
            />
          </div>
          <div className="sponsor-logo">
            <img 
              src={wolframLogo} 
              alt="Wolfram Logo" 
              className="wolfram-logo-img"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sponsor
