import { skills } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import { skillIcons } from './Icons'
import { Reveal, Section, SectionHeading } from './Section'

export default function Skills() {
  const { ui } = useLanguage()

  return (
    <Section id="skills">
      <SectionHeading title={ui.skillsTitle} subtitle={ui.skillsSubtitle} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 110} className="h-full">
            <SkillCard group={group} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function SkillCard({ group }) {
  const { t } = useLanguage()
  const Icon = skillIcons[group.icon] ?? skillIcons.code
  const items = t(group.items)

  return (
    <div className="group card-hover h-full rounded-2xl border border-ink-200 bg-white p-6 hover:-translate-y-1 hover:scale-[1.015] hover:border-accent-500/40 hover:shadow-xl hover:shadow-accent-500/10 sm:p-7 dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.05]">
      <div className="mb-5 flex items-center gap-3">
        <span className="card-hover-child grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-accent-500/25 bg-accent-500/10 text-accent-600 group-hover:scale-110 group-hover:border-accent-500/50 group-hover:bg-accent-500/20 dark:text-accent-400">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="text-lg font-semibold text-ink-900 dark:text-white">
          {group.title}
        </h3>
      </div>

      <p className="mb-6 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
        {t(group.description)}
      </p>

      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="card-hover-child rounded-md border border-ink-200 bg-ink-50 px-2.5 py-1.5 font-mono text-xs text-ink-700 group-hover:border-accent-500/25 group-hover:text-ink-900 dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:group-hover:text-ink-100"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
