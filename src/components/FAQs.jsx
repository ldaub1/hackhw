import './FAQs.css'
import duckImage from '../assets/duck.png'

const faqs = [
  {
    question: "What is a game jam?",
    answer: "A game jam is a 48 hour coding marathon where teams of up to 5 come together to create a game under a theme and compete for prizes! We also have amazing speakers & workshops from the technology and gaming industry during the event."
  },
  {
    question: "Who can participate?",
    answer: "Any HW student in grades 8th-12th is welcome to participate."
  },
  {
    question: "What are the prizes?",
    answer: "There will be a variety of prizes for the winners. The prizes this year are a secret, but some examples of our past prizes are Nintendo Switches, Drones, Speakers, and a lot more cool stuff! (And even if you don't win, you'll still receive lots of fun swag.)"
  },
  {
    question: "What if I don't know how to code?",
    answer: "Not a problem at all! We have plenty of resources, tutorials, and workshops to help you build your own creations. Even if you don't have an interest in coding, you can form a team with 4 others and focus on any of your own artistic, design, musical, or narrative pursuits. Creating a project takes a lot more than coding, so work with your friends in a team to create your own adventures!"
  },
  {
    question: "What does it cost?",
    answer: "Our Hackathon is completely free! Food, prizes, and swag will be free of charge for all participants."
  }
]

function FAQs() {
  return (
    <section className="faqs">
      <div className="faqs-gradient-top"></div>
      <div className="faqs-gradient-bottom"></div>
      
      <div className="faqs-container">
        <h2 className="faqs-title pixel-font reveal">FAQs</h2>
        
        <div className="faqs-grid">
          <div className="faqs-column">
            {faqs.slice(0, 3).map((faq, index) => (
              <div key={index} className={`faq-item reveal delay-${index + 1}`}>
                <h3 className="faq-question serif-font">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
          
          <div className="faqs-column">
            {faqs.slice(3).map((faq, index) => (
              <div key={index} className={`faq-item reveal delay-${index + 2}`}>
                <h3 className="faq-question serif-font">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="duck-wrapper">
        <img src={duckImage} alt="Duck" className="duck-icon" />
      </div>
    </section>
  )
}

export default FAQs
