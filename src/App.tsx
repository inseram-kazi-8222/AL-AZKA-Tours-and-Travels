import { useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  Compass,
  Heart,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react'
import { supabase } from './lib/supabase'

const services = [
  {
    number: '01',
    title: 'Umrah journeys',
    description:
      'A thoughtful journey from your first questions to your return home.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Hajj travel',
    description:
      'Personal guidance to help you prepare for this once-in-a-lifetime pilgrimage.',
    icon: Heart,
  },
  {
    number: '03',
    title: 'Travel, made simpler',
    description:
      'Talk through flights, stays, transfers and the details that matter to you.',
    icon: Sparkles,
  },
]

const packages = [
  {
    number: '01',
    title: 'Umrah Essentials',
    description:
      'A considered starting point for pilgrims who value a straightforward, well-planned journey.',
    features: ['Journey planning', 'Stay options', 'Travel guidance'],
    tone: 'sand',
  },
  {
    number: '02',
    title: 'Umrah Comfort',
    description:
      'More room to shape the details around your preferred pace and travel style.',
    features: ['Personalised planning', 'Comfort-led options', 'Dedicated support'],
    tone: 'teal',
  },
  {
    number: '03',
    title: 'Family & private travel',
    description:
      'A conversation-led approach for families, groups and travellers with individual needs.',
    features: ['Flexible arrangements', 'Group enquiries', 'Made around you'],
    tone: 'sand',
  },
]

const teamMembers = [
  { number: '01', name: 'Chiraguddin Kazi (Munna Kazi)', designation: 'Designation to be added' },
  { number: '02', name: 'Iqbaluddin Kazi', designation: 'Designation to be added' },
  { number: '03', name: 'Saboor Shaikh', designation: 'Designation to be added' },
]

const faqs = [
  {
    question: 'How do I start planning my pilgrimage?',
    answer:
      'Send us an enquiry with your preferred journey and approximate dates. Our team can then learn what you need and discuss the next steps with you.',
  },
  {
    question: 'Can I ask about travel for my family or group?',
    answer:
      'Yes. Choose “Family or group travel” in the enquiry form and tell us a little about your group so we can understand your requirements.',
  },
  {
    question: 'Are package prices and dates fixed?',
    answer:
      'Travel dates, availability and pricing can change. We share current options when you enquire, so please confirm all details with our team before making plans.',
  },
]

const currentYear = new Date().getFullYear()

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formMessage, setFormMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormMessage(null)

    if (!supabase) {
      setFormMessage({
        type: 'error',
        text: 'The enquiry form is not set up yet. Please configure Supabase and email notifications to receive enquiries.',
      })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const inquiry = {
      full_name: String(formData.get('name') ?? '').trim(),
      contact: String(formData.get('contact') ?? '').trim(),
      service_interest: String(formData.get('service') ?? ''),
      message: String(formData.get('message') ?? '').trim(),
    }

    setIsSubmitting(true)

    const { error: insertError } = await supabase.from('inquiries').insert(inquiry)

    if (insertError) {
      setIsSubmitting(false)
      setFormMessage({
        type: 'error',
        text: 'We could not send your enquiry just now. Please try again in a moment.',
      })
      return
    }

    const { error: emailError } = await supabase.functions.invoke(
      'send-inquiry-email',
      { body: inquiry },
    )

    setIsSubmitting(false)

    if (emailError) {
      setFormMessage({
        type: 'error',
        text: 'Your enquiry was received, but we could not email the team. Please call +91 90490 69569.',
      })
      return
    }

    form.reset()
    setFormMessage({
      type: 'success',
      text: 'Thank you for reaching out. Your enquiry has been received.',
    })
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#fbfaf7] text-[#173c3b]">
      <header className="site-header">
        <div className="announcement">
          <span>Thoughtful travel for your sacred journey</span>
          <span className="announcement-divider" aria-hidden="true" />
          <span>Hajj · Umrah · More</span>
        </div>

        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Al-Azka home" onClick={closeMenu}>
            <img src="/al-azka-logo.png?v=2" alt="Al-Azka Tours & Travel" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#journeys" onClick={closeMenu}>Umrah</a>
            <a href="#ziyarat" onClick={closeMenu}>Ziyarat</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#team" onClick={closeMenu}>Our team</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Contacts</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" role="img" aria-label="The Kaaba at Masjid al-Haram in Makkah" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> A journey of faith, thoughtfully planned</p>
            <h1>Make room for<br /><em>what matters.</em></h1>
            <p className="hero-copy">
              Your pilgrimage is deeply personal. Let’s make the journey there
              feel a little simpler, calmer and more yours.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#contact">
                Begin your journey <ArrowRight size={17} />
              </a>
              <a className="text-link hero-link" href="#journeys">
                Explore our journeys <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon"><Heart size={17} /></span>
            <span>For the journey of a lifetime</span>
          </div>
          <span className="hero-index">01 — 03</span>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="intro-label">
            <span className="eyebrow">A little about us</span>
            <span className="label-line" />
          </div>
          <div className="intro-main">
            <h2>Some journeys stay<br />with you <em>forever.</em></h2>
            <div className="intro-copy">
              <p>
                At Al-Azka, we believe planning your Hajj or Umrah should feel
                personal, considered and clear. We take time to understand what
                matters to you, then help you explore the details at your own pace.
              </p>
              <a className="text-link" href="#contact">
                Let’s talk about your journey <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="services-section">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Here for every step</span>
                <h2>Considered care,<br /><em>from start to return.</em></h2>
              </div>
              <p>
                Every traveller has a different story. Start with what you need;
                we’ll help you take it from there.
              </p>
            </div>
            <div className="service-grid">
              {services.map(({ number, title, description, icon: Icon }) => (
                <article className="service-card" key={number}>
                  <div className="service-top">
                    <span className="service-number">{number}</span>
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="#contact" aria-label={`Ask us about ${title}`}>
                    Ask us about this <ArrowRight size={15} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="journeys-section section-wrap" id="journeys">
          <div className="journeys-heading">
            <div>
              <span className="eyebrow">Find your starting point</span>
              <h2>Journeys with <em>you in mind.</em></h2>
            </div>
            <p>Every detail can be discussed around your needs and preferences.</p>
          </div>
          <div className="package-grid">
            {packages.map((item) => (
              <article className={`package-card package-${item.tone}`} key={item.number}>
                <div className="package-topline">
                  <span>{item.number} / JOURNEY</span>
                  <ArrowRight size={18} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}><Check size={15} />{feature}</li>
                  ))}
                </ul>
                <a className="package-link" href="#contact">
                  Enquire about this journey <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
          <p className="pricing-note">
            Dates, inclusions and availability vary. Enquire for current options and details.
          </p>
        </section>

        <section className="promise-section" id="ziyarat">
          <div className="promise-image" role="img" aria-label="A peaceful view of a mosque at sunset" />
          <div className="promise-panel">
            <span className="eyebrow">The Al-Azka difference</span>
            <h2>Travel planning<br />with <em>heart.</em></h2>
            <p>
              You bring the intention. We’ll bring a listening ear, thoughtful
              guidance and room to shape a journey that feels right for you.
            </p>
            <div className="promise-points">
              <div><UsersRound size={19} /><span>Personal, human conversations</span></div>
              <div><ShieldCheck size={19} /><span>Clear guidance, without the guesswork</span></div>
              <div><Heart size={19} /><span>Care that keeps your needs at the centre</span></div>
            </div>
            <a className="button button-outline" href="#contact">
              Get to know us <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <section className="team-section section-wrap" id="team">
          <div className="team-heading">
            <span className="eyebrow">The people behind your journey</span>
            <h2>Meet your <em>travel team.</em></h2>
            <p>
              Real people, thoughtful guidance and support at every step of your journey.
            </p>
          </div>
          <div className="team-grid">
            {teamMembers.map(({ number, name, designation }) => (
              <article className="team-card" key={number}>
                <div className="team-photo-placeholder" role="img" aria-label={`Photo of ${name} coming soon`}>
                  <UserRound size={58} strokeWidth={1.1} aria-hidden="true" />
                  <span>PHOTO COMING SOON</span>
                </div>
                <div className="team-card-details">
                  <span className="team-number">TEAM {number}</span>
                  <h3>{name}</h3>
                  <p>{designation}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="faq-heading">
            <span className="eyebrow">A few helpful answers</span>
            <h2>Good to <em>know.</em></h2>
            <p>Have another question? We’re always happy to talk it through.</p>
            <a className="text-link" href="#contact">
              Send us your question <ArrowRight size={16} />
            </a>
          </div>
          <div className="faq-list">
            {faqs.map(({ question, answer }) => (
              <details className="faq-item" key={question}>
                <summary>{question}<span className="faq-plus" aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="contact-copy">
              <span className="eyebrow">Your next step starts here</span>
              <h2>Let’s talk about<br /><em>your journey.</em></h2>
              <p>
                Share a little about what you have in mind. We’ll be in touch to
                understand how we can help.
              </p>
              <div className="contact-note">
                <span className="contact-note-icon"><Heart size={17} /></span>
                <span>No pressure. Just a helpful first conversation.</span>
              </div>
            </div>

            <form className="inquiry-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <span>ENQUIRY FORM</span>
                <span>01 — 04</span>
              </div>
              <label>
                Your name
                <input name="name" type="text" autoComplete="name" placeholder="How should we address you?" maxLength={100} required />
              </label>
              <label>
                Email or phone number
                <input name="contact" type="text" autoComplete="email" placeholder="The best way to reach you" maxLength={200} required />
              </label>
              <label>
                What are you interested in?
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Select a journey</option>
                  <option value="Umrah">Umrah</option>
                  <option value="Hajj">Hajj</option>
                  <option value="Ziyarat">Ziyarat</option>
                  <option value="Family or group travel">Family or group travel</option>
                  <option value="Other travel enquiry">Other travel enquiry</option>
                </select>
              </label>
              <label>
                Anything else you’d like us to know? <span className="optional">(optional)</span>
                <textarea name="message" rows={3} placeholder="Dates, questions or anything that matters to you..." maxLength={2000} />
              </label>
              <button className="button button-gold form-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending enquiry…' : 'Send your enquiry'}
                {!isSubmitting && <ArrowRight size={17} />}
              </button>
              {formMessage && (
                <p className={`form-message ${formMessage.type}`} role="status">
                  {formMessage.text}
                </p>
              )}
              <p className="privacy-note">
                Your details are only used to respond to your enquiry.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="footer-brand" href="#home" aria-label="Al-Azka home">
              <img src="/al-azka-logo.png?v=2" alt="" />
            </a>
            <p>
              Thoughtfully planned Hajj, Umrah and Ziyarat journeys, shaped
              around what matters to you.
            </p>
          </div>

          <nav className="footer-column" aria-label="Quick links">
            <h2 className="footer-heading">Quick links</h2>
            <a href="#home">Home</a>
            <a href="#journeys">Umrah</a>
            <a href="#ziyarat">Ziyarat</a>
            <a href="#about">About</a>
            <a href="#team">Our team</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer-column">
            <h2 className="footer-heading">Packages</h2>
            <a href="#journeys">Umrah packages</a>
            <a href="#contact">Ziyarat packages</a>
            <a href="#journeys">Family & private travel</a>
          </div>

          <div className="footer-column footer-connect">
            <h2 className="footer-heading">Stay connected</h2>
            <div className="footer-details">
              <a className="footer-detail" href="tel:+919049069569">
                <span className="footer-detail-icon"><Phone size={16} aria-hidden="true" /></span>
                <span className="footer-detail-copy">
                  <span className="footer-detail-label">Call us</span>
                  <span>+91 90490 69569</span>
                </span>
              </a>
              <a
                className="footer-detail"
                href="https://maps.google.com/?q=2nd+Floor+Poonam+Tower+Tiranga+Chowk+80+Feet+Road+Dhule"
                target="_blank"
                rel="noreferrer"
              >
                <span className="footer-detail-icon"><MapPin size={16} aria-hidden="true" /></span>
                <span className="footer-detail-copy">
                  <span className="footer-detail-label">Visit us</span>
                  <span>2nd Floor, Poonam Tower, Tiranga Chowk, 80 Feet Road, Dhule</span>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© {currentYear} AL-AZKA Tours & Travel</span>
          <p>For journeys that mean more.</p>
          <a className="back-top" href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
