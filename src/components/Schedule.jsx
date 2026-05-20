import { Link } from 'react-router-dom'
import './Schedule.css'

const day1Events = [
  { time: '8:00 AM', event: 'Check-In' },
  { time: '8:30 AM', event: 'Opening Ceremony' },
  { time: '9:00 AM', event: 'Hacking Begins' },
  { time: '1:00 PM', event: 'Lunch' },
  { time: '3:00 PM', event: 'Speaker' },
  { time: '7:00 PM', event: 'Dinner' },
  { time: '8:00 PM', event: 'Jackbox & Smash' },
  { time: '10:00 PM', event: 'Board Games' },
]

const day2Events = [
  { time: '8:30 AM', event: 'Breakfast Buffet' },
  { time: '10:30 AM', event: 'Speaker' },
  { time: '1:00 PM', event: 'Lunch' },
  { time: '5:30 PM', event: 'Projects Submission' },
  { time: '6:30 PM', event: 'Presentations' },
  { time: '8:30 PM', event: 'Dinner & Judging' },
]

function Schedule() {
  return (
    <section className="schedule">
      <div className="schedule-bg"></div>
      
      <div className="schedule-container">
        <div className="schedule-header">
          <div className="schedule-left">
            <h2 className="schedule-title pixel-font reveal-left glow-pulse">
              Event<br />Schedule
            </h2>
            <Link to="/register" className="schedule-btn reveal-left delay-2">
              Register to Attend
            </Link>
          </div>
        </div>
        
        <div className="schedule-grid">
          <div className="schedule-day reveal">
            <h3 className="day-title">DAY 1</h3>
            <ul className="events-list">
              {day1Events.map((item, index) => (
                <li key={index} className="event-item" style={{ transitionDelay: `${index * 0.05}s` }}>
                  <span className="event-time">{item.time}</span>
                  <span className="event-name">{item.event}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="schedule-day schedule-day-2 reveal delay-2">
            <h3 className="day-title">DAY 2</h3>
            <ul className="events-list">
              {day2Events.map((item, index) => (
                <li key={index} className="event-item" style={{ transitionDelay: `${index * 0.05}s` }}>
                  <span className="event-time">{item.time}</span>
                  <span className="event-name">{item.event}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Schedule
