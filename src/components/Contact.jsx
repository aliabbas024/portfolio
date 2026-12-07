import { useState } from 'react'
import { PROFILE } from '../content'
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

export const Contact = () => {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', message: '' })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      // clipboard blocked: the address is on screen anyway
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  // No server: the form opens the visitor's own email app with the message filled in.
  const send = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Hello from ${form.name}`)
    const body = encodeURIComponent(form.message)
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section section--sunk" id="contact" aria-labelledby="contact-title">
      <div className="contact wrap">
        <div className="contact__copy">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Have a role or a project? Let’s talk.</h2>
          <p>
            {PROFILE.location && <>Based in {PROFILE.location}. </>}I usually reply within a day.
          </p>
          <ul className="contact__links">
            {PROFILE.email && (
              <li>
                <a href={`mailto:${PROFILE.email}`}>
                  <MailIcon /> {PROFILE.email}
                </a>
                <button type="button" className="icon-btn" onClick={copyEmail} aria-label="Copy email address">
                  {copied ? <CheckIcon /> : <CopyIcon />}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email address copied' : ''}
                </span>
              </li>
            )}
            {PROFILE.github && (
              <li>
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <GitHubIcon /> GitHub
                </a>
              </li>
            )}
            {PROFILE.linkedin && (
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  <LinkedInIcon /> LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>

        {PROFILE.email ? (
          <form className="form" onSubmit={send}>
            <label>
              Your name
              <input
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              Message
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <button type="submit" className="btn btn--primary">
              Send message
            </button>
            <p className="form__hint">This opens your email app with the message ready to send.</p>
          </form>
        ) : (
          <p className="form form--todo">FILL IN: add your email in src/content.js and a message form appears here.</p>
        )}
      </div>
    </section>
  )
}
