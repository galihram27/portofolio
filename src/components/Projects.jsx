import { projects } from '../data/portfolio'
import { useLanguage } from '../i18n/LanguageContext'
import SmartImage from './SmartImage'
import { CheckIcon, ExternalLinkIcon, GithubIcon, ImageIcon } from './Icons'
import { Reveal, Section, SectionHeading } from './Section'

export default function Projects() {
  const { ui } = useLanguage()

  return (
    <Section id="projects">
      <SectionHeading title={ui.projectsTitle} subtitle={ui.projectsSubtitle} />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal
            key={`${project.title}-${i}`}
            delay={(i % 2) * 110}
            className={`h-full ${project.featured ? 'md:col-span-2' : ''}`}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function ProjectCard({ project }) {
  const { t, ui } = useLanguage()
  const { placeholder, featured } = project
  const features = t(project.features) ?? []

  return (
    <article
      className={`group/card card-hover flex h-full flex-col overflow-hidden rounded-2xl border ${
        placeholder
          ? 'border-dashed border-ink-300 bg-transparent dark:border-white/10'
          : 'border-ink-200 bg-white hover:-translate-y-1 hover:scale-[1.008] hover:border-accent-500/40 hover:shadow-xl hover:shadow-accent-500/10 dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.05]'
      }`}
    >
      {/* Screenshot halaman utama. Path diatur lewat `image` di portfolio.js */}
      <ProjectShot project={project} />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Header kartu */}
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1.5 font-mono text-xs tracking-wide text-accent-600 dark:text-accent-400">
              {t(project.subtitle)}
            </p>
            <h3
              className={`card-hover-child text-lg font-semibold sm:text-xl ${
                placeholder
                  ? 'text-ink-500 dark:text-ink-500'
                  : 'text-ink-900 group-hover/card:text-accent-600 dark:text-white dark:group-hover/card:text-accent-400'
              }`}
            >
              {project.title}
            </h3>
          </div>

          {placeholder && (
            <span className="shrink-0 rounded-full border border-ink-300 px-2.5 py-1 font-mono text-[10px] tracking-wider text-ink-500 uppercase dark:border-white/10">
              {ui.comingSoon}
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-400">
          {t(project.description)}
        </p>

        {/* Fitur utama */}
        {features.length > 0 && (
          <ul
            className={`mt-5 space-y-2.5 ${
              featured ? 'sm:grid sm:grid-cols-2 sm:gap-x-6 sm:space-y-0 sm:gap-y-3' : ''
            }`}
          >
            {features.map((feature, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-ink-600 dark:text-ink-400">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Badge teknologi */}
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="card-hover-child rounded-md border border-ink-200 bg-ink-50 px-2.5 py-1 font-mono text-[11px] text-ink-600 group-hover/card:border-accent-500/25 dark:border-white/10 dark:bg-white/5 dark:text-ink-400"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Tautan project. Otomatis nonaktif jika URL masih kosong di portfolio.js */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          <ProjectLink
            href={project.demo}
            icon={ExternalLinkIcon}
            unavailableLabel={ui.linkUnavailable}
            primary
          >
            {ui.liveDemo}
          </ProjectLink>
          <ProjectLink
            href={project.repo}
            icon={GithubIcon}
            unavailableLabel={ui.linkUnavailable}
          >
            {ui.githubRepo}
          </ProjectLink>
        </div>
      </div>
    </article>
  )
}

/** Area screenshot di bagian atas kartu project. */
function ProjectShot({ project }) {
  const { t } = useLanguage()

  return (
    <div
      className={`relative border-b ${
        project.placeholder
          ? 'border-dashed border-ink-200 dark:border-white/10'
          : 'border-ink-200 dark:border-white/10'
      }`}
    >
      {/* object-top: screenshot halaman penuh dipotong dari bawah, bukan dari
          tengah, jadi bagian atas (hero/header) selalu terlihat utuh. */}
      <SmartImage
        src={project.image}
        alt={t(project.imageAlt) || project.title}
        icon={<ImageIcon className="h-7 w-7" />}
        hint={project.image || 'public/projects/nama-project.png'}
        wrapperClassName={`w-full bg-ink-100 dark:bg-white/[0.02] ${
          project.featured ? 'aspect-video lg:aspect-[2/1]' : 'aspect-video'
        }`}
        className="object-top"
      />
    </div>
  )
}

function ProjectLink({ href, icon: Icon, children, unavailableLabel, primary = false }) {
  const iconEl = <Icon className="h-4 w-4" />

  // URL kosong -> tampilkan tombol nonaktif, bukan link yang mengarah ke mana-mana.
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={unavailableLabel}
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-ink-200 px-3.5 py-2 text-xs font-medium text-ink-400 opacity-60 dark:border-white/10 dark:text-ink-600"
      >
        {iconEl}
        {children}
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
        primary
          ? 'bg-accent-500/10 text-accent-700 hover:bg-accent-500/20 dark:text-accent-300'
          : 'border border-ink-200 text-ink-700 hover:border-accent-500/50 hover:text-accent-600 dark:border-white/10 dark:text-ink-300 dark:hover:text-accent-400'
      }`}
    >
      {iconEl}
      {children}
    </a>
  )
}
