import emailjs from '@emailjs/browser'
import { useRef, useState } from 'react'
import './App.css'

function App() {
  const form = useRef()
const [sending, setSending] = useState(false)
const [status, setStatus] = useState('')
  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          AS<span>.</span>
        </a>

        <div className="nav-links">
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Projects</a>
  <a href="#experience">Experience</a>
  <a href="#contact">Contact</a>
</div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="welcome-tag">
            WELCOME TO MY PORTFOLIO
          </span>

          <h1>
            Hi, I'm <span>Ashvanth.</span>
            <br />
            Building Ideas Into
            <br />
            Digital Experiences.
            <a
  href="/Ashvanth_Suresh_Resume.pdf"
  download="Ashvanth_Suresh_Resume.pdf"
  className="resume-button"
>
  Download Resume ↓
</a>
          </h1>

          <h2>Computer Science Engineering Student</h2>

          <p>
            I'm passionate about technology, software development,
            and creating meaningful digital solutions.
            I enjoy learning new technologies and turning ideas
            into practical projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work →
            </a>

            <a href="#contact" className="secondary-button">
              Get In Touch
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Ash123-crypto"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <span> | </span>
            <a href="#contact">Connect With Me</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-initials">AS</div>
            <div className="profile-caption">
              <span>DEVELOPER IN PROGRESS</span>
              <h3>Learning. Building. Growing.</h3>
            </div>
          </div>
          <div className="floating-badge">
            <span>✦</span> Open to Learning
          </div>
        </div>
      </section>

      {/* Placeholder sections */}
      
<section id="about" className="about-section">
  <div className="section-heading">
    <span>GET TO KNOW ME</span>
    <h2>About Me</h2>
    <p>A little introduction about who I am.</p>
  </div>

  <div className="about-content">
    <div className="about-text">
      <h3>Turning curiosity into creativity.</h3>

      <p>
        Hello! I'm Ashvanth Suresh, a Computer Science
        Engineering student passionate about technology
        and software development.
      </p>

      <p>
        I enjoy exploring new technologies, developing
        practical applications and solving real-world
        problems through innovative ideas.
      </p>

      <p>
        My interests include full-stack web development,
        Artificial Intelligence, Machine Learning and
        Internet of Things.
      </p>

      <p>
        My goal is to continuously improve my technical
        knowledge, build meaningful projects and grow
        as a software developer.
      </p>
    </div>

    <div className="about-details">
      <div className="detail-card">
        <span>EDUCATION</span>
        <h3>B.Tech – Computer Science</h3>
        <p>VISTAS, Chennai</p>
      </div>

      <div className="detail-card">
        <span>FOCUS AREAS</span>
        <h3>Development & Innovation</h3>
        <p>Web Development · AI · IoT</p>
      </div>

      <div className="detail-card">
        <span>CURRENT GOAL</span>
        <h3>Growing as a Developer</h3>
        <p>Learning, building and improving.</p>
      </div>
    </div>
  </div>
</section>


      
{/* Skills Section */}
<section id="skills" className="skills-section">

  <div className="section-heading">
    <span>MY TECHNICAL EXPERTISE</span>
    <h2>Skills & Technologies</h2>
    <p>Technologies I use and continue to explore.</p>
  </div>

  <div className="skills-grid">

    <div className="skill-card">
      <div className="skill-icon">⌨</div>
      <h3>Programming Languages</h3>
      <div className="skill-tags">
        <span>Python</span>
        <span>Java</span>
        <span>JavaScript</span>
        <span>HTML</span>
        <span>CSS</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">◈</div>
      <h3>Frontend Development</h3>
      <div className="skill-tags">
        <span>React.js</span>
        <span>JavaScript</span>
        <span>HTML5</span>
        <span>CSS3</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">⚙</div>
      <h3>Backend Development</h3>
      <div className="skill-tags">
        <span>Python</span>
        <span>Django</span>
        <span>REST APIs</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">▤</div>
      <h3>Database Management</h3>
      <div className="skill-tags">
        <span>MySQL</span>
        <span>PostgreSQL</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">⌘</div>
      <h3>Developer Tools</h3>
      <div className="skill-tags">
        <span>Git</span>
        <span>GitHub</span>
        <span>VS Code</span>
        <span>Google Colab</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">✦</div>
      <h3>Areas of Interest</h3>
      <div className="skill-tags">
        <span>Artificial Intelligence</span>
        <span>Machine Learning</span>
        <span>IoT</span>
        <span>Full Stack Development</span>
      </div>
    </div>

  </div>
</section>


     
{/* Projects Section */}
<section id="projects" className="projects-section">

  <div className="section-heading">
    <span>MY RECENT WORK</span>
    <h2>Featured Projects</h2>
    <p>Exploring ideas and building practical solutions.</p>
  </div>

  <div className="projects-grid">

    <article className="project-card">
      <div className="project-number">01</div>
      <div className="project-content">
        <span className="project-category">AI & COMPUTER VISION</span>
        <h3>Road Health Index</h3>
        <p>
          An AI-powered road monitoring concept that detects
          potholes and cracks and evaluates road conditions
          to support predictive maintenance.
        </p>
        <div className="project-tags">
          <span>Python</span>
          <span>YOLO</span>
          <span>OpenCV</span>
        </div>
        <span className="project-status">Academic Project</span>
      </div>
    </article>

    <article className="project-card">
      <div className="project-number">02</div>
      <div className="project-content">
        <span className="project-category">MACHINE LEARNING</span>
        <h3>Smart Fraud Detection</h3>
        <p>
          A machine learning project focused on identifying
          suspicious transaction patterns and supporting
          intelligent fraud detection.
        </p>
        <div className="project-tags">
          <span>Python</span>
          <span>Machine Learning</span>
          <span>Data Analysis</span>
        </div>
        <span className="project-status">Development Project</span>
      </div>
    </article>

    <article className="project-card">
      <div className="project-number">03</div>
      <div className="project-content">
        <span className="project-category">WEB DEVELOPMENT</span>
        <h3>Personal Portfolio</h3>
        <p>
          A responsive professional portfolio showcasing
          my background, technical skills, projects
          and development journey.
        </p>
        <div className="project-tags">
          <span>React</span>
          <span>JavaScript</span>
          <span>CSS</span>
        </div>
        <span className="project-status">Currently Building</span>
      </div>
    </article>

  </div>
</section>


    
{/* Experience & Achievements */}
<section id="experience" className="experience-section">

  <div className="section-heading">
    <span>MY JOURNEY</span>
    <h2>Experience & Achievements</h2>
    <p>Learning, leading and growing through every opportunity.</p>
  </div>

  <div className="experience-list">

    <div className="experience-card">
      <div className="experience-icon">01</div>
      <div>
        <span className="experience-type">EDUCATION</span>
        <h3>B.Tech – Computer Science Engineering</h3>
        <p>Vels Institute of Science, Technology and Advanced Studies</p>
        <span className="experience-date">2024 – 2028</span>
      </div>
    </div>

    <div className="experience-card">
      <div className="experience-icon">02</div>
      <div>
        <span className="experience-type">LEADERSHIP</span>
        <h3>Class Representative</h3>
        <p>
          Coordinating academic communication, student
          activities and interactions between students
          and faculty.
        </p>
      </div>
    </div>

    <div className="experience-card">
      <div className="experience-icon">03</div>
      <div>
        <span className="experience-type">EVENT COORDINATION</span>
        <h3>BUILDATHON 2026 – FUTURE FORGE</h3>
        <p>
          Contributed to event coordination, participant
          management and organising activities for a
          university-level technical event.
        </p>
      </div>
    </div>

    <div className="experience-card">
      <div className="experience-icon">04</div>
      <div>
        <span className="experience-type">PROFESSIONAL DEVELOPMENT</span>
        <h3>Continuous Technical Learning</h3>
        <p>
          Exploring Full Stack Development, Artificial
          Intelligence and emerging technologies through
          practical learning and technical training.
        </p>
      </div>
    </div>

  </div>
</section>

{/* Contact Section */}
<section id="contact" className="contact-section">

  <div className="section-heading">
    <span>GET IN TOUCH</span>
    <h2>Let's Connect</h2>
    <p>Have an opportunity or an interesting project? I'd love to hear from you.</p>
  </div>

  <div className="contact-container">

    <div className="contact-info">
      <h3>Let's start a conversation.</h3>

      <p>
        I'm always interested in learning, collaborating
        and exploring new opportunities in technology
        and software development.
      </p>

      <div className="contact-detail">
        <strong>Email</strong>
        <p>asvanthsuresh@gmail.com</p>
      </div>

      <div className="contact-detail">
        <strong>GitHub</strong>
        <p>
          <a href="https://github.com/Ash123-crypto"
             target="_blank"
             rel="noreferrer">
            View my GitHub ↗
          </a>
        </p>
      </div>

      <div className="contact-detail">
        <strong>LinkedIn</strong>
        <p>
          <a
  href="https://www.linkedin.com/in/ashvanth-suresh-09066b32a/"
  target="_blank"
  rel="noopener noreferrer"
>
  Connect on LinkedIn ↗
</a>
        </p>
      </div>
    </div>

    
<form
  ref={form}
  className="contact-form"
  onSubmit={(e) => {
    e.preventDefault()
    setSending(true)
    setStatus('')

    emailjs.sendForm(
      'service_ah7jsxm',
      'template_qb427bg',
      form.current,
      'c2BXZbSwhhekdXji8'
    ).then(() => {
      setStatus('Message sent successfully!')
      form.current.reset()
    }).catch(() => {
      setStatus('Failed to send. Please try again.')
    }).finally(() => {
      setSending(false)
    })
  }}
>
  <label>Your Name</label>
  <input
    type="text"
    name="from_name"
    placeholder="Enter your name"
    required
  />

  <label>Your Email</label>
  <input
    type="email"
    name="from_email"
    placeholder="Enter your email"
    required
  />

  <label>Subject</label>
  <input
    type="text"
    name="subject"
    placeholder="What is this regarding?"
    required
  />

  <label>Your Message</label>
  <textarea
    name="message"
    placeholder="Write your message here..."
    rows="5"
    required
  />

  <button type="submit" disabled={sending}>
    {sending ? 'Sending...' : 'Send Message →'}
  </button>

  {status && <p>{status}</p>}
</form>


  </div>
</section>


      <footer>
        © 2026 Ashvanth Suresh. All rights reserved.
      </footer>
    </div>
  )
}

export default App
