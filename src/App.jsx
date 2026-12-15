import { useState } from 'react'
import teamImage from './assets/team.webp'
import performerOne from './assets/performer-1.jpg'
import performerTwo from './assets/performer-2.jpg'
import performerThree from './assets/performer-3.jpg'
import performerFour from './assets/performer-4.png'
import './App.css'

const performers = [
  {
    name: 'Messiah Philipo',
    specialty: 'Close-up magic',
    image: performerOne,
  },
  {
    name: 'Tony Hayimana',
    specialty: 'The art of illusion',
    image: performerTwo,
  },
  {
    name: 'Beni Iradukunda',
    specialty: 'Stage performance',
    image: performerThree,
  },
  {
    name: 'Luc Langevin',
    specialty: 'Sleight of hand',
    image: performerFour,
  },
]

const slides = [
  { title: 'Magic Guards', subtitle: 'Revealing The Extraordinary' },
  { title: 'Moments of Wonder', subtitle: 'Make your next event unforgettable' },
  { title: 'The Art of Magic', subtitle: 'A little mystery goes a long way' },
]

function BrandMark({ className = '' }) {
  return (
    <a className={`brand-mark ${className}`} href="#home" aria-label="Magic Guards home">
      <svg viewBox="0 0 120 120" role="img" aria-hidden="true">
        <circle cx="60" cy="60" r="60" fill="black" />
        <path
          d="M60 13 43 47c-6 12 3 19 15 13-16 5-23-8-31 1-9 10 1 25 14 23 8-1 14-8 19-16-2 17-11 27-16 34h32c-5-7-14-17-16-34 5 8 11 15 19 16 13 2 23-13 14-23-8-9-15 4-31-1 12 6 21-1 15-13L60 13Zm0 8v33c-7 6-12 11-17 16 7 0 13-3 17-8 4 5 10 8 17 8-5-5-10-10-17-16V21Z"
          fill="white"
        />
        <text x="60" y="108" textAnchor="middle" fill="white" fontSize="7" fontWeight="800" letterSpacing=".5">
          MAGIC GUARDS
        </text>
      </svg>
    </a>
  )
}

function ArrowIcon({ direction }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={direction === 'left' ? 'm15 4-8 8 8 8' : 'm9 4 8 8-8 8'}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  )
}

function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const currentSlide = slides[activeSlide]

  const changeSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main>
      <section className="hero" id="home" aria-label="Welcome to Magic Guards">
        <div className="hero-sky" />
        <div className="stars" aria-hidden="true" />
        <div className="hero-hat" aria-hidden="true">
          <span className="hat-brim" />
          <span className="hat-crown" />
          <span className="hat-band" />
          <span className="magic-wand" />
          <span className="wand-spark spark-one">✦</span>
          <span className="wand-spark spark-two">✧</span>
          <span className="wand-spark spark-three">✦</span>
        </div>

        <header className="site-header">
          <BrandMark />
          <nav className="main-nav" aria-label="Main navigation">
            <a className="active" href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact Us</a>
          </nav>
        </header>

        <div className="hero-copy" aria-live="polite">
          <p className="eyebrow">Where wonder takes center stage</p>
          <h1>{currentSlide.title}</h1>
          <p className="hero-tagline">{currentSlide.subtitle}</p>
        </div>

        <button className="carousel-arrow arrow-left" onClick={() => changeSlide(-1)} aria-label="Previous slide">
          <ArrowIcon direction="left" />
        </button>
        <button className="carousel-arrow arrow-right" onClick={() => changeSlide(1)} aria-label="Next slide">
          <ArrowIcon direction="right" />
        </button>
        <div className="carousel-dots" aria-label="Choose a slide">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              className={index === activeSlide ? 'selected' : ''}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === activeSlide ? 'true' : undefined}
            />
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-inner">
          <img
            className="about-image"
            src={teamImage}
            alt="A team working together outdoors"
          />
          <div className="about-copy">
            <p className="section-kicker">A little mystery. A lot of magic.</p>
            <h2>About Us</h2>
            <p>
              Magic Guards is a prominent Burundian quartet of illusionists and street
              magicians known for pioneering modern magic across Burundi and
              East Africa. Performing at cultural venues like the Institut Français
              du Burundi and on regional television, they captivate audiences with
              mind-bending sleight-of-hand, mentalism, and visual tricks.
            </p>
            <p>
              Often misunderstood by locals as witchcraft, the group actively
              educates the public that their performances rely purely on
              psychological misdirection, practice, and the art of illusion.
            </p>
            <a className="button button-dark" href="#features">Read More</a>
          </div>
        </div>
      </section>

      <section className="performers-section" id="features">
        <div className="section-heading">
          <p className="section-kicker">Meet the people behind the wonder</p>
          <h2>Meet the Guards</h2>
          <p className="section-subtitle">Description</p>
        </div>
        <div className="performer-grid">
          {performers.map((performer) => (
            <article className="performer-card" key={performer.name}>
              <img src={performer.image} alt={performer.name} />
              <div className="performer-caption">
                <h3>{performer.name}</h3>
                <p>{performer.specialty}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact">
        <div className="footer-main">
          <div className="footer-grid">
            <section className="footer-contact">
              <h2>Contact Us</h2>
              <p className="footer-intro">Send us a message</p>
              <form onSubmit={handleSubmit}>
                <label className="visually-hidden" htmlFor="fullname">Full name</label>
                <input id="fullname" name="fullname" placeholder="Fullname" required />
                <label className="visually-hidden" htmlFor="email">Your email</label>
                <input id="email" name="email" type="email" placeholder="Your Email" required />
                <label className="visually-hidden" htmlFor="message">Your message</label>
                <textarea id="message" name="message" placeholder="Your Message" required />
                <button className="button button-submit" type="submit">
                  {submitted ? 'Message sent' : 'Submit'}
                </button>
                {submitted && <p className="form-feedback" role="status">Thanks for reaching out. We’ll be in touch soon.</p>}
              </form>
            </section>

            <section className="footer-sitemap" id="pricing">
              <h2>Quick Links</h2>
              <p className="footer-intro">All our pages</p>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
              </ul>
            </section>

            <section className="footer-details" aria-label="Contact details">
              <BrandMark className="footer-logo" />
              <a href="https://wa.me/250792418333?text=Hello%21%20I%20visited%20your%20website%20and%20would%20like%20more%20information." target='_blank'>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11 11 0 0 0 3.4.5 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17.8 17.8 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .5 3.4 1 1 0 0 1-.2 1z" /></svg>
                +250 792 418 333
              </a>
              <a href="mailto:info@email.com" target="_blank">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 2v.3l9 6.2 9-6.2V7l-9 6.2zM4 17h16V9.7l-7.4 5.1a1 1 0 0 1-1.2 0L4 9.7z" /></svg>
                info@email.com
              </a>
            </section>
          </div>
        </div>
        <div className="copyright">Copyright 2026 All Rights Reserved - Magic Guards</div>
      </footer>
    </main>
  )
}

export default App