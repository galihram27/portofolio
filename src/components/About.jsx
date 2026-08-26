import { about } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import { Reveal, Section, SectionHeading } from './Section'

export default function About() {
  const { t, ui } = useLanguage()
  const paragraphs = t(about.paragraphs)

  return (
    <Section id="about">
      <SectionHeading title={ui.aboutTitle} />

      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        {/* Narasi */}
        <div className="space-y-5">
          {paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 90}>
              <p className="text-base leading-relaxed text-ink-600 sm:text-lg dark:text-ink-400">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Ringkasan akademik */}
        <Reveal delay={120}>
          <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-6 sm:p-7 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="mb-5 font-mono text-xs tracking-wider text-ink-500 uppercase">
              {ui.educationTitle}
            </h3>
            <dl className="space-y-4">
              {about.highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-baseline justify-between gap-4 border-b border-ink-200/70 pb-4 last:border-0 last:pb-0 dark:border-white/5"
                >
                  <dt className="text-sm text-ink-500 dark:text-ink-500">
                    {t(item.label)}
                  </dt>
                  <dd className="text-right text-sm font-semibold text-ink-900 dark:text-ink-100">
                    {t(item.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
