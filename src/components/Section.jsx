import { useReveal } from '../hooks/useReveal'

/** Pembungkus section: lebar konten, jarak vertikal, dan id untuk anchor navbar. */
export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  )
}

/** Judul section dengan subjudul opsional. */
export function SectionHeading({ title, subtitle }) {
  const ref = useReveal()

  return (
    <div ref={ref} className="reveal mb-12 sm:mb-16">
      <h2 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 dark:text-ink-400">
          {subtitle}
        </p>
      )}
    </div>
  )
}

/**
 * Membungkus konten apa pun dengan animasi reveal saat scroll.
 * `delay` (ms) berguna untuk memberi efek berurutan pada daftar kartu.
 */
export function Reveal({ children, delay = 0, className = '' }) {
  const ref = useReveal()

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
