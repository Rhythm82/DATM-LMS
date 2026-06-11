import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaBell, FaBookOpen, FaCheckCircle, FaClipboardCheck, FaExchangeAlt, FaSearch, FaShieldAlt, FaUserGraduate } from 'react-icons/fa'
import { GiBookmarklet, GiBookshelf } from 'react-icons/gi'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const heroImage = 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80'
const studentImage = 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1000&q=80'
const librarianImage = 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=80'

const books = [
  'Data Structures',
  'Modern Physics',
  'Java Spring Boot',
  'Digital Logic',
  'World Literature',
  'Machine Learning',
  'Database Systems',
  'Engineering Math'
]

const overviewCards = [
  { icon: FaSearch, title: 'Discover Faster', text: 'Search by title, author, department, or semester from one clean interface.' },
  { icon: FaBookOpen, title: 'Request Digitally', text: 'Students can request available books and follow status updates without paper slips.' },
  { icon: FaShieldAlt, title: 'Secure Access', text: 'JWT authentication, protected routes, and Spring Security keep the app foundation strong.' }
]

const studentItems = [
  'Search books by title, author, department, and semester',
  'Request available books from the dashboard',
  'View issued books and due dates',
  'Receive due-date and fine notifications'
]

const librarianItems = [
  'Add, remove, and manage book records',
  'Accept or reject student book requests',
  'Issue books, receive returns, and track fines',
  'Block students by roll number when required'
]

const stats = [
  { label: 'Total Book Collections', value: '48K+' },
  { label: 'Active Students', value: '1.2K' },
  { label: 'Pending Requests', value: '87' },
  { label: 'Issued Books', value: '390' }
]

const workflow = [
  { icon: FaSearch, title: 'Search catalog', text: 'Students filter book availability before sending a request.' },
  { icon: FaClipboardCheck, title: 'Approve request', text: 'Librarians review queue items and issue books with status history.' },
  { icon: FaExchangeAlt, title: 'Track return', text: 'Returns, due dates, and fines stay visible in one shared workflow.' }
]

export default function HomePage() {
  return (
    <div className="relative overflow-hidden bg-slate-50 text-slate-900 dark:bg-[#06171c] dark:text-slate-100">
      <Navbar />
      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(240,253,244,0.96),rgba(240,249,255,0.86)_54%,rgba(255,255,255,0.92))] dark:bg-[linear-gradient(135deg,rgba(6,23,28,0.98),rgba(12,74,110,0.55)_55%,rgba(15,23,42,0.92))]" />
          <div className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-12">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-7">
              <span className="inline-flex rounded-full border border-emerald-300/40 bg-emerald-100/80 px-4 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700 dark:border-emerald-300/20 dark:bg-emerald-300/10 dark:text-emerald-200">
                DatmLib LMS
              </span>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-slate-950 dark:text-white md:text-6xl">
                Smart Library Management System
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Manage book search, requests, issues, returns, due dates, and fines digitally with a joyful full-stack library workflow.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/signup" className="inline-flex items-center gap-2 rounded-full bg-sky-300 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-sky-300/30 transition hover:bg-emerald-300">
                  Create Account
                  <FaArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/login" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-emerald-300 hover:text-emerald-700 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                  Join Library
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 34 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
              <div className="float-book absolute -left-3 top-8 z-10 hidden h-20 w-16 rotate-[-8deg] rounded-lg bg-emerald-400 p-3 shadow-2xl shadow-emerald-500/30 md:block">
                <GiBookmarklet className="h-full w-full text-white" />
              </div>
              <div className="float-book absolute -right-2 bottom-16 z-10 hidden h-20 w-16 rotate-6 rounded-lg bg-amber-300 p-3 shadow-2xl shadow-amber-400/30 delay-300 md:block">
                <FaBookOpen className="h-full w-full text-slate-900" />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/30 bg-white/70 p-3 shadow-2xl shadow-sky-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 dark:shadow-sky-900/30">
                <img src={heroImage} alt="Modern library shelves" className="h-72 w-full rounded-xl object-cover sm:h-[420px]" />
                <div className="grid gap-3 p-3 sm:grid-cols-3">
                  {[
                    ['48K+', 'Books'],
                    ['1.2K', 'Students'],
                    ['JWT', 'Secure']
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-xl bg-slate-950/90 p-4 text-white dark:bg-white/10">
                      <p className="text-2xl font-semibold">{value}</p>
                      <p className="text-sm text-slate-300">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="overflow-hidden border-y border-slate-200/70 bg-white py-5 dark:border-white/10 dark:bg-slate-950/70">
          <div className="book-strip flex w-max gap-4">
            {[...books, ...books].map((book, index) => (
              <div key={`${book}-${index}`} className="flex min-w-56 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                <GiBookshelf className="h-6 w-6 text-emerald-500" />
                <span className="font-semibold text-slate-700 dark:text-slate-100">{book}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="overview" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-500">Overview</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">One platform for daily library operations</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              DatmLib LMS connects students and librarians through secure authentication, digital requests, issue tracking, returns, due dates, and fine workflows.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {overviewCards.map((item) => {
              const Icon = item.icon
              return (
                <motion.div whileHover={{ y: -6 }} key={item.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950/75 dark:shadow-black/20">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600 dark:bg-sky-300/10 dark:text-sky-200">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">{item.text}</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        <section id="features" className="bg-emerald-50/70 py-20 dark:bg-slate-950/45">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
            <FeaturePanel title="Student Experience" image={studentImage} icon={FaUserGraduate} items={studentItems} />
            <FeaturePanel title="Librarian Control" image={librarianImage} icon={FaBell} items={librarianItems} />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
                <p className="text-3xl font-semibold text-slate-950 dark:text-white">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="workflow" className="border-y border-slate-200/70 bg-white py-20 dark:border-white/10 dark:bg-slate-950/65">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">Workflow</p>
                <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white md:text-4xl">From discovery to return without manual slips</h2>
                <p className="mt-4 text-slate-600 dark:text-slate-300">
                  The core flow keeps students informed and gives librarians the control points they need for daily circulation.
                </p>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {workflow.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <motion.div whileHover={{ y: -5 }} key={item.title} className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-300/10 dark:text-emerald-200">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-sm font-bold text-slate-400">0{index + 1}</span>
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-8 rounded-xl border border-slate-200 bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/20 dark:border-white/10 dark:bg-white/10 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-300">Start now</p>
              <h2 className="mt-3 text-3xl font-semibold">Create a student account and test the library flow.</h2>
              <p className="mt-3 max-w-2xl text-slate-300">Sign up, log in, and land in the protected dashboard ready for book requests and issue tracking.</p>
            </div>
            <Link to="/signup" className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300">
              Create Account
              <FaArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function FeaturePanel({ title, image, icon: Icon, items }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-emerald-900/5 dark:border-white/10 dark:bg-slate-950/80">
      <img src={image} alt={title} className="h-64 w-full object-cover" />
      <div className="p-7">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-300/10 dark:text-emerald-200">
            <Icon className="h-5 w-5" />
          </span>
          <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{title}</h3>
        </div>
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-slate-600 dark:text-slate-300">
              <FaCheckCircle className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}