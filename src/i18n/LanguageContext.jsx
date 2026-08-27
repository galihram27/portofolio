import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from '../data/portfolio'

const STORAGE_KEY = 'lang'
const LANGUAGES = ['id', 'en']
const DEFAULT_LANGUAGE = 'id'

const LanguageContext = createContext(null)

function getInitialLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE

  // Paksa bahasa lewat URL: ?lang=id atau ?lang=en
  // Dipakai saat mengekspor PDF, dan berguna kalau ingin membagikan tautan
  // langsung dalam bahasa tertentu.
  const forced = new URLSearchParams(window.location.search).get('lang')
  if (LANGUAGES.includes(forced)) return forced

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.includes(saved)) return saved
  } catch {
    /* localStorage bisa diblokir (mode privat), abaikan saja. */
  }

  // Pengunjung yang browsernya tidak berbahasa Indonesia langsung dapat
  // versi Inggris, tanpa harus menekan tombol apa pun.
  const browserLang = navigator.language?.toLowerCase() ?? ''
  return browserLang.startsWith('id') ? 'id' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage)

  useEffect(() => {
    // Penting untuk SEO dan pembaca layar: beri tahu bahasa halaman saat ini.
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* abaikan */
    }
  }, [lang])

  const toggleLang = useCallback(
    () => setLang((current) => (current === 'id' ? 'en' : 'id')),
    [],
  )

  /**
   * Mengambil nilai sesuai bahasa aktif.
   * Kalau nilainya objek { id, en } -> ambil sesuai bahasa.
   * Kalau string / array biasa (nama, link, nama teknologi) -> kembalikan apa adanya.
   */
  const t = useCallback(
    (value) => {
      if (value && !Array.isArray(value) && typeof value === 'object') {
        return value[lang] ?? value[DEFAULT_LANGUAGE] ?? ''
      }
      return value
    },
    [lang],
  )

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t, ui: ui[lang] }),
    [lang, toggleLang, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

/** Dipakai komponen: const { t, ui, lang, toggleLang } = useLanguage() */
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage harus dipakai di dalam <LanguageProvider>')
  }
  return context
}
