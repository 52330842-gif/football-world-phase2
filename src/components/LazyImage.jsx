import { useRef, useState, useEffect } from 'react'

export default function LazyImage({ src, alt, className = '', wrapperClassName = '', fill = false }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '120px', threshold: 0.01 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const wrapperClasses = fill
    ? `sport-card-img-wrap ${wrapperClassName}`
    : `relative ${wrapperClassName}`

  return (
    <div ref={ref} className={wrapperClasses}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse rounded-lg bg-white/10" aria-hidden="true" />
      )}
      {inView && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`lazy-image ${loaded ? 'lazy-image-loaded' : ''} ${className}`}
        />
      )}
    </div>
  )
}
