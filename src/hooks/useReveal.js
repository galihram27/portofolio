import { useEffect, useRef } from 'react'

/**
 * Memberi efek fade + slide-up halus saat elemen masuk viewport.
 * Pakai: const ref = useReveal(); <div ref={ref} className="reveal">...</div>
 *
 * @param {{ threshold?: number, once?: boolean }} options
 */
export function useReveal({ threshold = 0.15, once = true } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Browser lawas tanpa IntersectionObserver: langsung tampilkan.
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          if (once) observer.unobserve(el)
        } else if (!once) {
          el.classList.remove('is-visible')
        }
      },
      { threshold, rootMargin: '0px 0px -60px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once])

  return ref
}
