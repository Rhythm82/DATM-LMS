import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { GiBookCover } from 'react-icons/gi'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Overview', href: '#overview' },
  { label: 'Features', href: '#features' },
  { label: 'Workflow', href: '#workflow' }
]

export default function Navbar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const isHome = location.pathname === '/'

  const resolveHref = (href) => (isHome || !href.startsWith('#') ? href : `/${href}`)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/55">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-slate-950 dark:text-white">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 shadow-glow dark:text-emerald-200">
            <GiBookCover className="h-6 w-6" />
          </span>
          DATM LMS
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          {links.map((item) => (
            <a key={item.label} href={resolveHref(item.href)} className="transition hover:text-sky-500">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/login" className="hidden rounded-full border border-slate-200/70 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-300 hover:text-sky-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-sky-300/20 sm:inline-flex">
            Login
          </Link>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/70 bg-white/80 text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200/70 bg-white/95 px-6 py-4 dark:border-white/10 dark:bg-slate-950/95 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((item) => (
              <a key={item.label} href={resolveHref(item.href)} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
