import { contact, profile } from '../data/portfolio'
import SmartImage from './SmartImage'
import { useLanguage } from '../i18n/LanguageContext'
import {
  ArrowRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  UserIcon,
} from './Icons'

export default function Hero() {
  const { t, ui } = useLanguage()

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-24"
    >
      {/* Dekorasi latar: grid halus + cahaya aksen */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-32 left-1/2 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-accent-500/10 blur-[120px] dark:bg-accent-500/15" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          {/* ---------- Kolom teks ---------- */}
          <div className="order-2 max-w-3xl lg:order-1">
            <h1 className="text-4xl font-extrabold tracking-tight text-ink-900 sm:text-6xl lg:text-6xl xl:text-7xl dark:text-white">
              {profile.name}
            </h1>

            <p className="mt-5 font-mono text-sm text-accent-600 sm:text-base dark:text-accent-400">
              {profile.tagline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-400">
              {t(profile.intro)}
            </p>

            {/* Tombol aksi utama */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-accent-500/20 transition-all hover:bg-accent-400 hover:shadow-accent-500/30"
              >
                {ui.viewProjects}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={profile.cvUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink-300 px-6 py-3 text-sm font-semibold text-ink-800 transition-colors hover:border-accent-500/50 hover:text-accent-600 dark:border-white/15 dark:text-ink-200 dark:hover:text-accent-400"
              >
                <DownloadIcon className="h-4 w-4" />
                {ui.downloadCv}
              </a>
            </div>

            {/* Tautan sosial */}
            <div className="mt-12 flex items-center gap-3">
              <SocialLink href={contact.github} label="GitHub">
                <GithubIcon className="h-5 w-5" />
              </SocialLink>
              <SocialLink href={contact.linkedin} label="LinkedIn">
                <LinkedinIcon className="h-5 w-5" />
              </SocialLink>
            </div>
          </div>

          {/* ---------- Foto profil ----------
              Path diatur lewat `profile.photo` di src/data/portfolio.js.
              Kosongkan nilainya ('') untuk menyembunyikan foto sepenuhnya. */}
          {profile.photo !== '' && (
            <div className="order-1 lg:order-2">
              <ProfilePhoto />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function ProfilePhoto() {
  const { t } = useLanguage()

  return (
    <div className="group relative mx-auto w-48 sm:w-64 lg:w-80 xl:w-96">
      {/* Cahaya aksen di belakang foto */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-full bg-accent-500/20 blur-2xl transition-opacity duration-500 dark:bg-accent-500/25"
      />

      {/* Bingkai foto */}
      <div className="relative aspect-square rounded-full border border-ink-200 bg-white p-2 shadow-xl shadow-ink-900/5 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/30">
        <SmartImage
          src={profile.photo}
          alt={t(profile.photoAlt) || profile.name}
          loading="eager"
          icon={<UserIcon className="h-8 w-8" />}
          hint="public/profile.jpg"
          objectPosition={profile.photoPosition}
          wrapperClassName="h-full w-full rounded-full"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </div>
  )
}

function SocialLink({ href, label, children, external = true }) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      className="grid h-10 w-10 place-items-center rounded-lg border border-ink-200 text-ink-600 transition-all hover:-translate-y-0.5 hover:border-accent-500/50 hover:text-accent-600 dark:border-white/10 dark:text-ink-400 dark:hover:text-accent-400"
    >
      {children}
    </a>
  )
}
