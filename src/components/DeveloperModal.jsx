import { useEffect } from 'react'

export default function DeveloperModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="developer-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-pitch-950/80 backdrop-blur-md animate-fade-in"
        onClick={onClose}
        aria-label="Close developer card"
      />

      <div className="developer-card relative w-full max-w-md animate-fade-up">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white/80 transition-all hover:bg-black/50 hover:text-white"
          aria-label="Close"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="developer-card-header">
          <div className="developer-card-header-glow" aria-hidden="true" />
          <div className="developer-card-avatar">
            <span>SB</span>
            <div className="developer-card-avatar-ring" aria-hidden="true" />
          </div>
          <h3 id="developer-modal-title" className="developer-card-name">
            Simon Boulos
          </h3>
          <p className="developer-card-role">Web Developer · CSCI390 Student</p>
          <div className="developer-card-id">
            <span className="developer-card-id-label">Student ID</span>
            <span className="developer-card-id-value">52330842</span>
          </div>
        </div>

        <div className="developer-card-body">
          <div className="developer-card-info-grid">
            <div className="developer-card-info-item">
              <span className="developer-card-info-icon">🎓</span>
              <div>
                <p className="developer-card-info-label">Course</p>
                <p className="developer-card-info-value">CSCI390 — Web Programming</p>
              </div>
            </div>
            <div className="developer-card-info-item">
              <span className="developer-card-info-icon">👨‍🏫</span>
              <div>
                <p className="developer-card-info-label">Instructor</p>
                <p className="developer-card-info-value">Dr. Ihab Hassoun</p>
              </div>
            </div>
            <div className="developer-card-info-item">
              <span className="developer-card-info-icon">⚽</span>
              <div>
                <p className="developer-card-info-label">Project</p>
                <p className="developer-card-info-value">Football World · Phase 2</p>
              </div>
            </div>
            <div className="developer-card-info-item">
              <span className="developer-card-info-icon">💻</span>
              <div>
                <p className="developer-card-info-label">Stack</p>
                <p className="developer-card-info-value">React · Tailwind · Vite</p>
              </div>
            </div>
          </div>

          <button type="button" onClick={onClose} className="btn-primary mt-6 w-full">
            Close Profile
          </button>
        </div>
      </div>
    </div>
  )
}
