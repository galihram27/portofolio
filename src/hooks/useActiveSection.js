import { useEffect, useState } from 'react'

/**
 * Mengembalikan id section yang sedang terlihat di layar, dipakai navbar
 * untuk menandai link aktif.
 *
 * @param {string[]} sectionIds daftar id <section> sesuai urutan di halaman
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0])

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const handleScroll = () => {
      // Titik acuan sedikit di bawah navbar agar terasa natural.
      const line = window.scrollY + window.innerHeight * 0.3

      // Jika sudah menyentuh dasar halaman, section terakhir selalu aktif.
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 2
      if (atBottom) {
        setActiveId(elements[elements.length - 1].id)
        return
      }

      let current = elements[0].id
      for (const el of elements) {
        if (el.offsetTop <= line) current = el.id
      }
      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [sectionIds])

  return activeId
}
