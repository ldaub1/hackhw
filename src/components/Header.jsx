import './Header.css'

function Header() {
  return (
    <div className="header">
      <div className="header-grid">
        <div className="header-item fade-in">
          <span className="header-label serif-font">Save the date</span>
          <span className="header-value">February 16th-17th</span>
        </div>
        <div className="header-item fade-in">
          <span className="header-label serif-font">Check-in starts</span>
          <span className="header-value">8:00 AM</span>
        </div>
        <div className="header-item fade-in">
          <span className="header-label serif-font">Event begins at</span>
          <span className="header-value">8:30 AM</span>
        </div>
        <div className="header-item fade-in">
          <span className="header-label serif-font">See you there</span>
          <span className="header-value">Harvard-Westlake Upper School Mudd Library</span>
        </div>
      </div>
    </div>
  )
}

export default Header
