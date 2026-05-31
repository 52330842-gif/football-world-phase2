import { useState } from 'react'
import PageHeader from '../components/PageHeader'

const initialForm = { name: '', email: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required'
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters'

  if (!values.email.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address'

  if (!values.message.trim()) errors.message = 'Message is required'
  else if (values.message.trim().length < 10) errors.message = 'Message must be at least 10 characters'

  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <>
      <PageHeader
        badge="Contact"
        title="Get In Touch"
        subtitle="Have a question or feedback? Send us a message and we'll get back to you."
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-5 animate-fade-up">
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white">Contact Info</h3>
              <ul className="mt-6 space-y-5 text-sm text-pitch-200/80">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-lg">📧</span>
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p>simon.boulos@footballworld.com</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-lg">🎓</span>
                  <div>
                    <p className="font-semibold text-white">Course</p>
                    <p>CSCI390 — Web Programming</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-lg">👤</span>
                  <div>
                    <p className="font-semibold text-white">Developer</p>
                    <p>Simon Boulos · ID: 52330842</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white">Send Message</h3>

              {submitted && (
                <div className="mt-4 rounded-xl border border-pitch-400/30 bg-pitch-600/20 px-4 py-3 text-sm text-pitch-100">
                  ✅ Message sent successfully! Thank you for reaching out.
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-pitch-200">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className={`input-field ${errors.name ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-pitch-200">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`input-field ${errors.email ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-pitch-200">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={handleChange}
                    className={`input-field resize-none ${errors.message ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/30' : ''}`}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                </div>

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
