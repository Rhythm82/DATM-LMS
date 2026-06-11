import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/80 px-6 py-10 text-slate-500 dark:border-white/10 dark:bg-slate-950/80 dark:text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-slate-950 dark:text-white">DatmLib LMS</p>
          <p className="max-w-xl text-sm">A modern student-first library platform built with React and Spring Boot.</p>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com" className="transition hover:text-sky-500" target="_blank" rel="noreferrer">
            <FaGithub className="h-5 w-5" />
          </a>
          <a href="https://linkedin.com" className="transition hover:text-sky-500" target="_blank" rel="noreferrer">
            <FaLinkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
