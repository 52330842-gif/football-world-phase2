export default function FootballBadge({ children, icon = '⚽' }) {
  return (
    <div className="football-badge">
      <span className="football-badge-stripes" aria-hidden="true" />
      <span className="football-badge-shine" aria-hidden="true" />
      <span className="football-badge-icon">{icon}</span>
      <span className="football-badge-text">{children}</span>
    </div>
  )
}
