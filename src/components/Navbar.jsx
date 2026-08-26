import { useEffect, useMemo, useState } from 'react'
import { navLinks, profile } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import { useLanguage } from '../i18n/LanguageContext'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang, t, ui } = useLanguage()

  const sectionIds = useMemo(() => navLinks.map((l) => l.id), [])
  const activeId = useActiveSection(sectionIds)

  // Navbar diberi latar blur begitu halaman mulai di-scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Kunci scroll body selama menu mobile terbuka.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 1)
    .toUpperCase()

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ink-200/70 bg-white/80 backdrop-blur-lg dark:border-white/10 dark:bg-ink-950/80'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-18 sm:px-8">
        {/* Logo / inisial */}
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          aria-label={ui.backToTop}
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent-500/30 bg-accent-500/10 font-mono text-sm font-semibold text-accent-600 transition-colors group-hover:bg-accent-500/20 dark:text-accent-400">
            {initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-ink-900 sm:block dark:text-white">
            {profile.name}
          </span>
        </a>

        {/* Link desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-accent-600 dark:text-accent-400'
                    : 'text-ink-600 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white'
                }`}
              >
                {t(link.label)}
                <span
                  className={`absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent-500 transition-all duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle lang={lang} onToggle={toggleLang} label={ui.switchLanguage} />
          <ThemeToggle theme={theme} onToggle={toggleTheme} ui={ui} />

          <a
            href={profile.cvUrl}
            download
            className="hidden rounded-lg border border-accent-500/40 px-3.5 py-2 text-sm font-medium text-accent-600 transition-colors hover:bg-accent-500/10 sm:block dark:text-accent-400"
          >
            CV
          </a>

          {/* Tombol menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
            aria-expanded={menuOpen}
            className="grid h-9 w-9 place-items-center rounded-lg border border-ink-200 text-ink-700 transition-colors hover:bg-ink-100 md:hidden dark:border-white/10 dark:text-ink-300 dark:hover:bg-white/5"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Panel menu mobile */}
      <div
        className={`overflow-hidden border-t border-ink-200/70 bg-white/95 backdrop-blur-lg transition-[max-height,opacity] duration-300 md:hidden dark:border-white/10 dark:bg-ink-950/95 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-5 py-4">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                activeId === link.id
                  ? 'bg-accent-500/10 text-accent-600 dark:text-accent-400'
                  : 'text-ink-600 hover:bg-ink-100 dark:text-ink-400 dark:hover:bg-white/5'
              }`}
            >
              {t(link.label)}
            </a>
          ))}
          <a
            href={profile.cvUrl}
            download
            onClick={() => setMenuOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-accent-600 dark:text-accent-400"
          >
            {ui.downloadCv}
          </a>
        </div>
      </div>
    </header>
  )
}

/**
 * Tombol ganti bahasa. Yang ditampilkan adalah bahasa TUJUAN (bukan bahasa
 * aktif), supaya jelas bahwa menekannya akan berpindah ke bahasa tersebut.
 */
function LanguageToggle({ lang, onToggle, label }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="grid h-9 min-w-9 place-items-center rounded-lg border border-ink-200 px-2 font-mono text-xs font-semibold text-ink-700 transition-colors hover:bg-ink-100 dark:border-white/10 dark:text-ink-300 dark:hover:bg-white/5"
    >
      {lang === 'id' ? 'EN' : 'ID'}
    </button>
  )
}

function ThemeToggle({ theme, onToggle, ui }) {
  const label = theme === 'dark' ? ui.lightMode : ui.darkMode

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-lg border border-ink-200 text-ink-700 transition-colors hover:bg-ink-100 dark:border-white/10 dark:text-ink-300 dark:hover:bg-white/5"
    >
      {theme === 'dark' ? (
        <SunIcon className="h-[18px] w-[18px]" />
      ) : (
        <MoonIcon className="h-[18px] w-[18px]" />
      )}
    </button>
  )
}
