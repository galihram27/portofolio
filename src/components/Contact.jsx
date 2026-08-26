import { contact, profile } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import {
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons'
import { Reveal, Section, SectionHeading } from './Section'

export default function Contact() {
  const { t, ui } = useLanguage()

  return (
    <Section id="contact">
      <SectionHeading title={ui.contactTitle} subtitle={ui.contactSubtitle} />

      <Reveal>
        <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-7 sm:p-10 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Detail kontak */}
            <div className="space-y-1">
              <ContactRow
                icon={MailIcon}
                label={ui.labelEmail}
                value={contact.email}
                href={`mailto:${contact.email}`}
              />
              {contact.phone && (
                <ContactRow
                  icon={PhoneIcon}
                  label={ui.labelPhone}
                  value={contact.phone}
                  href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                />
              )}
              <ContactRow
                icon={LinkedinIcon}
                label="LinkedIn"
                value={displayUrl(contact.linkedin)}
                href={contact.linkedin}
                external
              />
              <ContactRow
                icon={GithubIcon}
                label="GitHub"
                value={displayUrl(contact.github)}
                href={contact.github}
                external
              />
              {contact.location && (
                <ContactRow
                  icon={MapPinIcon}
                  label={ui.labelLocation}
                  value={t(contact.location)}
                />
              )}
            </div>

            {/* Ajakan */}
            <div className="flex flex-col justify-center lg:border-l lg:border-ink-200 lg:pl-10 dark:lg:border-white/10">
              <h3 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-white">
                {ui.contactCtaTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                {ui.contactCtaText}
              </p>

              <div className="mt-7">
                <a
                  href={profile.cvUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-5 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-accent-500/20 transition-all hover:bg-accent-400"
                >
                  <DownloadIcon className="h-4 w-4" />
                  {ui.downloadCv}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

function ContactRow({ icon: Icon, label, value, href, external = false }) {
  const content = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-ink-200 bg-white text-ink-600 transition-colors group-hover:border-accent-500/40 group-hover:text-accent-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-400 dark:group-hover:text-accent-400">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[11px] tracking-wider text-ink-500 uppercase">
          {label}
        </span>
        <span className="block truncate text-sm font-medium text-ink-900 dark:text-ink-200">
          {value}
        </span>
      </span>
    </>
  )

  const className =
    'group flex items-center gap-4 rounded-xl px-2 py-3 transition-colors'

  if (!href) {
    return <div className={className}>{content}</div>
  }

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      className={`${className} hover:bg-white dark:hover:bg-white/5`}
    >
      {content}
    </a>
  )
}

/** Menyingkat URL panjang jadi teks yang enak dibaca. */
function displayUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
