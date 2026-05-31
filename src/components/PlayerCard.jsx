import LazyImage from './LazyImage'

export default function PlayerCard({ player }) {
  return (
    <article className="sport-card sport-card-player">
      <span className="sport-card-accent" aria-hidden="true" />

      <div className="sport-card-media sport-card-media-player">
        <div className="sport-card-media-bg" aria-hidden="true" />
        <LazyImage
          src={player.image}
          alt={player.name}
          fill
          className="sport-card-img sport-card-img-player"
        />
      </div>

      <div className="sport-card-content sport-card-content-player">
        <h3 className="sport-card-title">{player.name}</h3>
        <div className="sport-card-tags">
          <span className="sport-card-badge">{player.position}</span>
          <span className="sport-card-badge sport-card-badge-muted">{player.team}</span>
        </div>
        <p className="sport-card-desc">{player.description}</p>
      </div>
    </article>
  )
}
