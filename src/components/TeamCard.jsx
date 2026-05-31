import LazyImage from './LazyImage'

export default function TeamCard({ team, compact = false }) {
  return (
    <article className={`sport-card ${compact ? 'sport-card-compact' : ''}`}>
      <span className="sport-card-accent" aria-hidden="true" />

      <div className="sport-card-media">
        <div className="sport-card-media-bg" aria-hidden="true" />
        <LazyImage
          src={team.image}
          alt={`${team.name} logo`}
          fill
          className="sport-card-img"
        />
      </div>

      <div className="sport-card-content">
        <h3 className="sport-card-title">{team.name}</h3>
        {!compact && <p className="sport-card-subtitle">{team.country}</p>}
        <span className="sport-card-badge">{team.league}</span>
      </div>
    </article>
  )
}
