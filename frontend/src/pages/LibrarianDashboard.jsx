import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaBook, FaClipboardList, FaExchangeAlt, FaLayerGroup, FaSignOutAlt, FaSyncAlt } from 'react-icons/fa'
import { GiBookCover } from 'react-icons/gi'
import ThemeToggle from '../components/ThemeToggle'
import { getBooks, getIssuedBooks, getLibrarianStats, issueBook, returnIssuedBook } from '../api/api'
import { clearAuth, getUser } from '../utils/auth'

const emptyIssueForm = { bookId: '', rollNumber: '', days: 14 }

export default function LibrarianDashboard() {
  const navigate = useNavigate()
  const [profile] = useState(getUser() || { name: 'Librarian' })
  const [stats, setStats] = useState({ totalBooks: 0, issuedBooks: 0, pendingSubmissions: 0, availableCopies: 0 })
  const [books, setBooks] = useState([])
  const [issuedBooks, setIssuedBooks] = useState([])
  const [issueForm, setIssueForm] = useState(emptyIssueForm)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const availableBooks = useMemo(() => books.filter((book) => book.availableCopies > 0), [books])

  const loadDashboard = async () => {
    const [statsData, bookData, issuedData] = await Promise.all([
      getLibrarianStats(),
      getBooks(),
      getIssuedBooks({ status: 'ISSUED' })
    ])
    setStats(statsData)
    setBooks(bookData)
    setIssuedBooks(issuedData)
    setIssueForm((prev) => ({ ...prev, bookId: prev.bookId || bookData[0]?.id || '' }))
  }

  useEffect(() => {
    loadDashboard().catch(() => setError('Could not load librarian dashboard.'))
  }, [])

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  const handleIssue = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      await issueBook({ ...issueForm, days: Number(issueForm.days) })
      setMessage('Book issued successfully. Quantity reduced by 1.')
      setIssueForm((prev) => ({ ...emptyIssueForm, bookId: prev.bookId }))
      await loadDashboard()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not issue this book.')
    } finally {
      setLoading(false)
    }
  }

  const handleReturn = async (id) => {
    setError('')
    setMessage('')
    try {
      await returnIssuedBook(id)
      setMessage('Book returned successfully. Quantity increased by 1.')
      await loadDashboard()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not return this book.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#06171c] dark:text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-slate-200 bg-white/85 p-5 dark:border-white/10 dark:bg-slate-950/80 lg:block">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-200">
              <GiBookCover className="h-7 w-7" />
            </span>
            <div>
              <p className="font-semibold text-slate-950 dark:text-white">DatmLib LMS</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Librarian Portal</p>
            </div>
          </div>

          <nav className="mt-10 space-y-2">
            <Link className="flex items-center gap-3 rounded-xl bg-sky-100 px-4 py-3 text-sm font-semibold text-sky-700 dark:bg-sky-300/15 dark:text-sky-100" to="/dashboard/librarian">
              <FaLayerGroup className="h-4 w-4" />
              Dashboard
            </Link>
            <Link className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10" to="/dashboard/librarian/books">
              <FaBook className="h-4 w-4" />
              All Books
            </Link>
          </nav>

          <button onClick={handleLogout} className="mt-10 flex w-full items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100 dark:border-red-400/20 dark:bg-red-500/10 dark:text-red-200">
            <FaSignOutAlt className="h-4 w-4" />
            Logout
          </button>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-500">Librarian Dashboard</p>
                <h1 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">Welcome, {profile.name}</h1>
              </div>
              <div className="flex items-center gap-3">
                <Link to="/dashboard/librarian/books" className="hidden rounded-full bg-sky-300 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 sm:inline-flex">All Books</Link>
                <ThemeToggle />
                <button onClick={handleLogout} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-700 dark:border-red-400/20 dark:bg-red-500/10 dark:text-red-200" aria-label="Logout">
                  <FaSignOutAlt className="h-4 w-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8">
            {(message || error) && (
              <div className={`mb-5 rounded-xl px-4 py-3 text-sm font-medium ${error ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-200' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-300/10 dark:text-emerald-100'}`}>
                {error || message}
              </div>
            )}

            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard icon={FaBook} label="Total Books" value={stats.totalBooks} />
              <StatCard icon={FaClipboardList} label="Issued Books" value={stats.issuedBooks} />
              <StatCard icon={FaExchangeAlt} label="Pending Submissions" value={stats.pendingSubmissions} />
              <StatCard icon={FaLayerGroup} label="Available Qty" value={stats.availableCopies} />
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
              <form onSubmit={handleIssue} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Assign Book to Student</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Use the student's roll number. Available quantity reduces after issue.</p>
                <div className="mt-5 space-y-4">
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">
                    <span className="mb-2 block">Book</span>
                    <select required value={issueForm.bookId} onChange={(e) => setIssueForm((prev) => ({ ...prev, bookId: e.target.value }))} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5">
                      {availableBooks.map((book) => (
                        <option key={book.id} value={book.id}>{book.title} ({book.availableCopies} left)</option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">
                    <span className="mb-2 block">Student Roll Number</span>
                    <input required value={issueForm.rollNumber} onChange={(e) => setIssueForm((prev) => ({ ...prev, rollNumber: e.target.value }))} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" placeholder="Example: BCA5001" />
                  </label>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">
                    <span className="mb-2 block">Issue Days</span>
                    <input required min="1" type="number" value={issueForm.days} onChange={(e) => setIssueForm((prev) => ({ ...prev, days: e.target.value }))} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
                  </label>
                  <button disabled={loading || !availableBooks.length} className="w-full rounded-full bg-sky-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60">
                    {loading ? 'Issuing...' : 'Issue Book'}
                  </button>
                </div>
              </form>

              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Issued Book Assignments</h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Shows which book is assigned to which student roll number.</p>
                  </div>
                  <button onClick={loadDashboard} className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold dark:border-white/10">
                    <FaSyncAlt className="h-4 w-4" />
                    Refresh
                  </button>
                </div>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[680px] text-left text-sm">
                    <thead className="text-slate-500 dark:text-slate-400">
                      <tr>
                        <th className="py-3 pr-4">Book</th>
                        <th className="py-3 pr-4">Student</th>
                        <th className="py-3 pr-4">Roll</th>
                        <th className="py-3 pr-4">Due</th>
                        <th className="py-3 pr-4">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                      {issuedBooks.map((issue) => (
                        <tr key={issue.id}>
                          <td className="py-3 pr-4 font-medium text-slate-950 dark:text-white">{issue.bookTitle}</td>
                          <td className="py-3 pr-4">{issue.studentName}</td>
                          <td className="py-3 pr-4">{issue.rollNumber}</td>
                          <td className="py-3 pr-4">{issue.dueAt ? new Date(issue.dueAt).toLocaleDateString() : '-'}</td>
                          <td className="py-3 pr-4">
                            <button onClick={() => handleReturn(issue.id)} className="rounded-full bg-emerald-100 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-200 dark:bg-emerald-300/10 dark:text-emerald-100">Return</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!issuedBooks.length && <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500 dark:bg-white/5 dark:text-slate-300">No issued books yet.</p>}
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600 dark:bg-sky-300/10 dark:text-sky-200">
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-5 text-3xl font-semibold text-slate-950 dark:text-white">{value ?? 0}</p>
      <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-300">{label}</p>
    </div>
  )
}
