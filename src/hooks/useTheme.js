import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'

  // Paksa tema lewat URL: ?theme=light atau ?theme=dark
  // Dipakai saat mengekspor PDF (mode terang) dan berguna kalau ingin
  // membagikan tautan dengan tampilan tertentu.
  const forced = new URLSearchParams(window.location.search).get('theme')
  if (forced === 'light' || forced === 'dark') return forced

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* localStorage bisa diblokir (mode privat), abaikan saja. */
  }
  // Dark theme sebagai default situs ini.
  return 'dark'
}

/** Mengelola dark/light mode dengan menambah-menghapus class .dark di <html>. */
export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* abaikan */
    }
  }, [theme])

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    [],
  )

  return { theme, toggleTheme }
}
