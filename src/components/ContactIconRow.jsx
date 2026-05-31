function ContactIconButton({ href, external, onClick, icon, label, variant }) {
  const className = `contact-icon-btn contact-icon-${variant}`

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={className}
        aria-label={label}
        title={label}
      >
        {icon}
        <span className="contact-icon-tooltip">{label}</span>
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={className} aria-label={label} title={label}>
      {icon}
      <span className="contact-icon-tooltip">{label}</span>
    </button>
  )
}

export default function ContactIconRow({ onDeveloperClick }) {
  return (
    <div className="contact-icon-row">
      <ContactIconButton
        href="mailto:simon.boulos@footballworld.com"
        icon={<span className="contact-icon-inner contact-icon-inner-gmail" />}
        label="Email via Gmail"
        variant="gmail"
      />
      <ContactIconButton
        href="https://classroom.google.com"
        external
        icon={<span className="contact-icon-inner contact-icon-inner-classroom" />}
        label="Google Classroom"
        variant="classroom"
      />
      <ContactIconButton
        onClick={onDeveloperClick}
        icon={<span className="contact-icon-inner contact-icon-inner-developer">SB</span>}
        label="Developer Profile"
        variant="developer"
      />
    </div>
  )
}
