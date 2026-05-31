import { useRef, useState, useEffect } from 'react'

export default function LazyCard({ children, className = '', style }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '100px', threshold: 0.05 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`${visible ? 'card-reveal-visible' : 'card-reveal-pending'} ${className}`}
      style={style}
    >
      {visible ? (
        children
      ) : (
        <div className="sport-card sport-card-placeholder h-full min-h-[18.5rem] animate-pulse rounded-2xl bg-white/5" aria-hidden="true" />
      )}
    </div>
  )
}
