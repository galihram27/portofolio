import { contact, profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './Icons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-200 py-10 dark:border-white/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <p className="text-center text-sm text-ink-500 sm:text-left">
          &copy; {year} {profile.name}.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="text-ink-500 transition-colors hover:text-accent-600 dark:hover:text-accent-400"
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="text-ink-500 transition-colors hover:text-accent-600 dark:hover:text-accent-400"
          >
            <LinkedinIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  )
}
