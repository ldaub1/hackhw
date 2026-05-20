import { useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import './Register.css'

// Google Apps Script URL for syncing to Google Sheets
const GOOGLE_SHEETS_URL = 'https://script.google.com/a/macros/hwemail.com/s/AKfycbzmcrIy-ajUFBtcsdHITXVagQDt0miw6u2uOcxYQxWsvjpaxFJc8QI4ousFEDq0DiMjIw/exec'

const GRADES = ['8th', '9th', '10th', '11th', '12th']

const OVERNIGHT_OPTIONS = [
  'Yes, I plan on staying at the Game Jam overnight.',
  'No, I will go home at night and come back in the morning.',
  "I'm not sure, I will let you know when I arrive at the Game Jam."
]

const HEARD_FROM_OPTIONS = [
  "I've been to another HackHW event!",
  'Wolverscreens',
  'Flyers',
  'Friends',
  'Teachers',
  'Emails (all school)',
  'Emails (priority signups)',
  'Instagram',
  'Activities Fair Booth'
]

const EXPERIENCE_OPTIONS = [
  'I have never programmed in my life.',
  'I know a little bit.',
  'I am quite familiar with a programming language.',
  'I am an experienced programmer.'
]

const PROGRAMMING_CLASSES = [
  'Yes, outside of school',
  'I am taking or took Intro to Programming I',
  'I am taking or took Intro to Programming II',
  'I am taking or took The Principles of Computer Science',
  'I am taking or took AP Computer Science A or Advanced Computer Science',
  'I am taking or took Honors Design & Data Structures',
  'I am taking Honors Topics in Computer Science'
]

const TEAM_OPTIONS = [
  'I have a team in mind, and I have confirmed with my teammates',
  "I'll be working by myself on a one person team",
  'Please find me a team'
]

// Define all questions
const QUESTIONS = [
  { id: 'fullName', type: 'text', label: 'Full Name (First + Last)', required: true },
  { id: 'phoneNumber', type: 'tel', label: 'Phone Number', required: true },
  { id: 'grade', type: 'radio', label: 'Grade', options: GRADES, required: true },
  { id: 'stayingOvernight', type: 'radio', label: 'Do you plan on staying overnight?', options: OVERNIGHT_OPTIONS, required: true },
  { id: 'parentEmail', type: 'email', label: "Parent/Guardian's Email", required: true },
  { id: 'dietaryRestrictions', type: 'text', label: 'Food allergies or dietary restrictions?', placeholder: "Reply 'None' if you don't have any", required: true },
  { id: 'heardFrom', type: 'checkbox', label: 'How did you hear about the Game Jam?', hint: 'Check all that apply', options: HEARD_FROM_OPTIONS, required: true },
  { id: 'programmingExperience', type: 'radio', label: 'How much programming experience do you have?', hint: 'No experience is required!', options: EXPERIENCE_OPTIONS, required: true },
  { id: 'programmingClasses', type: 'checkbox', label: 'Have you taken a programming class?', hint: 'Leave blank if not. Artists, designers, and musicians are welcome!', options: PROGRAMMING_CLASSES, required: false },
  { id: 'teamStatus', type: 'radio', label: 'Team Status', options: TEAM_OPTIONS, required: true },
  // Team members (conditional)
  { id: 'member1', type: 'text', label: 'Member 1 (yourself)', required: true, conditional: 'hasTeam' },
  { id: 'member2', type: 'text', label: 'Member 2', required: false, conditional: 'hasTeam' },
  { id: 'member3', type: 'text', label: 'Member 3', required: false, conditional: 'hasTeam' },
  { id: 'member4', type: 'text', label: 'Member 4', required: false, conditional: 'hasTeam' },
  { id: 'member5', type: 'text', label: 'Member 5', required: false, conditional: 'hasTeam' },
  // Code of conduct
  { id: 'acceptCodeOfConduct', type: 'conduct', label: 'Code of Conduct', required: true },
  // Discord
  { id: 'discord', type: 'discord', label: 'Join the Discord!', required: true },
]

function Register() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [validationError, setValidationError] = useState('')
  const [direction, setDirection] = useState('forward')
  
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    grade: '',
    stayingOvernight: '',
    parentEmail: '',
    dietaryRestrictions: '',
    heardFrom: [],
    programmingExperience: '',
    programmingClasses: [],
    teamStatus: '',
    member1: '',
    member2: '',
    member3: '',
    member4: '',
    member5: '',
    acceptCodeOfConduct: false,
    joinedDiscord: false,
    discordUsername: ''
  })

  // Filter questions based on conditions
  const getActiveQuestions = () => {
    return QUESTIONS.filter(q => {
      if (q.conditional === 'hasTeam') {
        return formData.teamStatus === 'I have a team in mind, and I have confirmed with my teammates'
      }
      return true
    })
  }

  const activeQuestions = getActiveQuestions()
  const currentQ = activeQuestions[currentQuestion]
  const totalQuestions = activeQuestions.length
  const progress = ((currentQuestion + 1) / totalQuestions) * 100

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    setValidationError('')
  }

  const handleCheckboxArrayChange = (name, value, checked) => {
    setFormData(prev => ({
      ...prev,
      [name]: checked 
        ? [...prev[name], value]
        : prev[name].filter(item => item !== value)
    }))
    setValidationError('')
  }

  const validateCurrentQuestion = () => {
    if (!currentQ.required) return true
    
    const value = formData[currentQ.id]
    
    if (currentQ.type === 'checkbox') {
      return Array.isArray(value) && value.length > 0
    }
    if (currentQ.type === 'conduct') {
      return formData.acceptCodeOfConduct
    }
    if (currentQ.type === 'discord') {
      return formData.joinedDiscord
    }
    
    return value !== '' && value !== false
  }

  const nextQuestion = () => {
    if (!validateCurrentQuestion()) {
      setValidationError('Please answer this question before continuing.')
      return
    }
    
    setValidationError('')
    setDirection('forward')
    
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      handleSubmit()
    }
  }

  const prevQuestion = () => {
    setValidationError('')
    setDirection('backward')
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && currentQ.type !== 'checkbox' && currentQ.type !== 'conduct' && currentQ.type !== 'discord') {
      e.preventDefault()
      nextQuestion()
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const submissionData = {
        ...formData,
        heardFrom: formData.heardFrom,
        submittedAt: serverTimestamp(),
        email: formData.parentEmail
      }

      // Save to Firebase
      await addDoc(collection(db, 'registrations'), submissionData)
      
      // Also send to Google Sheets if URL is configured
      if (GOOGLE_SHEETS_URL) {
        try {
          // Use URL params to bypass CORS - this is the most reliable method
          const params = new URLSearchParams()
          params.append('data', JSON.stringify(formData))
          
          // Create a hidden iframe and form to submit
          const iframe = document.createElement('iframe')
          iframe.name = 'sheets_iframe'
          iframe.style.display = 'none'
          document.body.appendChild(iframe)
          
          const form = document.createElement('form')
          form.method = 'POST'
          form.action = GOOGLE_SHEETS_URL
          form.target = 'sheets_iframe'
          
          const input = document.createElement('input')
          input.type = 'hidden'
          input.name = 'data'
          input.value = JSON.stringify(formData)
          form.appendChild(input)
          
          document.body.appendChild(form)
          form.submit()
          
          // Clean up after a delay
          setTimeout(() => {
            document.body.removeChild(form)
            document.body.removeChild(iframe)
          }, 2000)
        } catch (sheetsError) {
          console.error('Google Sheets sync error:', sheetsError)
        }
      }
      
      setSubmitSuccess(true)
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitError('There was an error submitting your registration. Please try again.')
      setIsSubmitting(false)
    }
  }

  if (submitSuccess) {
    return (
      <div className="register-page">
        <div className="register-container success-container">
          <h1 className="register-title pixel-font">
            Registration<br />Complete!
          </h1>
          <p className="success-message">
            Thank you for signing up for HackHW 2026! We'll see you on February 16th-17th at Mudd Library.
          </p>
          <p className="success-submessage">
            Make sure to check your email and Discord for updates!
          </p>
          <Link to="/" className="btn-return">
            Return Home
          </Link>
        </div>
      </div>
    )
  }

  const renderQuestion = () => {
    const animationClass = direction === 'forward' ? 'slide-in-right' : 'slide-in-left'
    
    switch (currentQ.type) {
      case 'text':
      case 'tel':
      case 'email':
        return (
          <div className={`question-container ${animationClass}`} key={currentQ.id}>
            <label className="question-label">
              {currentQ.label}
              {currentQ.required && <span className="required">*</span>}
            </label>
            {currentQ.hint && <p className="question-hint">{currentQ.hint}</p>}
            <input
              type={currentQ.type}
              name={currentQ.id}
              value={formData[currentQ.id]}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              className="question-input"
              placeholder={currentQ.placeholder || ''}
              autoFocus
            />
          </div>
        )
      
      case 'radio':
        return (
          <div className={`question-container ${animationClass}`} key={currentQ.id}>
            <label className="question-label">
              {currentQ.label}
              {currentQ.required && <span className="required">*</span>}
            </label>
            {currentQ.hint && <p className="question-hint">{currentQ.hint}</p>}
            <div className="options-grid">
              {currentQ.options.map((option, idx) => (
                <label 
                  key={option} 
                  className={`option-card ${formData[currentQ.id] === option ? 'selected' : ''}`}
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <input
                    type="radio"
                    name={currentQ.id}
                    value={option}
                    checked={formData[currentQ.id] === option}
                    onChange={handleInputChange}
                  />
                  <span className="option-indicator"></span>
                  <span className="option-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )
      
      case 'checkbox':
        return (
          <div className={`question-container ${animationClass}`} key={currentQ.id}>
            <label className="question-label">
              {currentQ.label}
              {currentQ.required && <span className="required">*</span>}
            </label>
            {currentQ.hint && <p className="question-hint">{currentQ.hint}</p>}
            <div className="options-grid checkboxes">
              {currentQ.options.map((option, idx) => (
                <label 
                  key={option} 
                  className={`option-card checkbox ${formData[currentQ.id].includes(option) ? 'selected' : ''}`}
                  style={{ animationDelay: `${idx * 0.03}s` }}
                >
                  <input
                    type="checkbox"
                    value={option}
                    checked={formData[currentQ.id].includes(option)}
                    onChange={(e) => handleCheckboxArrayChange(currentQ.id, option, e.target.checked)}
                  />
                  <span className="option-indicator checkbox"></span>
                  <span className="option-text">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )
      
      case 'conduct':
        return (
          <div className={`question-container ${animationClass}`} key={currentQ.id}>
            <label className="question-label">Code of Conduct</label>
            <div className="conduct-box">
              <p><strong>Harassment is never tolerated.</strong> This includes offensive language or gestures about gender, age, sexual orientation, disability, physical appearance, race, religion, economic status.</p>
              <p><strong>Teams</strong> can have 1-5 members. No pre-coding allowed, but public assets are permitted. Teams retain ownership of their creations.</p>
              <p><strong>No alcohol.</strong> Violators will be removed and banned.</p>
              <p><strong>Campus movement</strong> requires a faculty chaperone. Violations result in being sent home.</p>
              <p>School rules apply at all times.</p>
            </div>
            <label className={`option-card checkbox accept ${formData.acceptCodeOfConduct ? 'selected' : ''}`}>
              <input
                type="checkbox"
                name="acceptCodeOfConduct"
                checked={formData.acceptCodeOfConduct}
                onChange={handleInputChange}
              />
              <span className="option-indicator checkbox"></span>
              <span className="option-text">I have read and accept the HackHW Code of Conduct <span className="required">*</span></span>
            </label>
          </div>
        )
      
      case 'discord':
        return (
          <div className={`question-container ${animationClass}`} key={currentQ.id}>
            <label className="question-label">Join the Discord!</label>
            <p className="question-hint">The official Discord will be used for important event communications.</p>
            
            <a 
              href="https://discord.gg/3XJqXsNFsd" 
              target="_blank" 
              rel="noopener noreferrer"
              className="discord-btn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="discord-icon">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              Join HackHW Discord
            </a>

            <label className={`option-card checkbox accept ${formData.joinedDiscord ? 'selected' : ''}`}>
              <input
                type="checkbox"
                name="joinedDiscord"
                checked={formData.joinedDiscord}
                onChange={handleInputChange}
              />
              <span className="option-indicator checkbox"></span>
              <span className="option-text">I have joined the Discord <span className="required">*</span></span>
            </label>

            <div className="discord-username-field">
              <label className="small-label">What's your Discord username?</label>
              <input
                type="text"
                name="discordUsername"
                value={formData.discordUsername}
                onChange={handleInputChange}
                className="question-input small"
                placeholder="username#0000 or @username"
              />
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="register-page">
      <div className="register-flow">
        <Link to="/" className="back-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="back-icon">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </Link>

        <div className="flow-header">
          <h1 className="flow-title pixel-font">HackHW 2026</h1>
          <p className="flow-subtitle">Registration</p>
        </div>

        <div className="progress-container">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="progress-text">{currentQuestion + 1} of {totalQuestions}</span>
        </div>

        <div className="question-area">
          {renderQuestion()}
          
          {validationError && (
            <p className="validation-error">{validationError}</p>
          )}
          
          {submitError && (
            <p className="validation-error">{submitError}</p>
          )}
        </div>

        <div className="nav-buttons">
          {currentQuestion > 0 && (
            <button type="button" onClick={prevQuestion} className="nav-btn prev">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          )}
          
          <button 
            type="button" 
            onClick={nextQuestion} 
            className="nav-btn next"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              'Submitting...'
            ) : currentQuestion === totalQuestions - 1 ? (
              <>
                Submit
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </>
            ) : (
              <>
                Continue
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>

        <div className="keyboard-hint">
          Press <kbd>Enter ↵</kbd> to continue
        </div>
      </div>
    </div>
  )
}

export default Register
