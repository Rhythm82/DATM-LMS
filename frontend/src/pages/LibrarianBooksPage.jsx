import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaEdit, FaPlus, FaSave, FaSearch, FaSignOutAlt, FaTrash } from 'react-icons/fa'
import ThemeToggle from '../components/ThemeToggle'
import { createBook, deleteBook, getBooks, updateBook, updateBookQuantity } from '../api/api'
import { clearAuth } from '../utils/auth'

const emptyBook = {
  title: '',
  author: '',
  isbn: '',
  categoryId: 'Coding',
  departmentId: 'BCA',
  semester: '1',
  totalCopies: 1,
  availableCopies: 1
}

const departments = ['BCA', 'BBA']
const semesters = ['1', '2', '3', '4', '5', '6']
const categories = ['Coding', 'Business']

export default function LibrarianBooksPage() {
  const navigate = useNavigate()
  const [books, setBooks] = useState([])
  const [filters, setFilters] = useState({ search: '', departmentId: '', semester: '' })
  const [form, setForm] = useState(emptyBook)
  const [editingId, setEditingId] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const filteredParams = useMemo(() => {
    return Object.fromEntries(Object.entries(filters).filter(([, value]) => value))
  }, [filters])

  const loadBooks = async () => {
    const data = await getBooks(filteredParams)
    setBooks(data)
  }

  useEffect(() => {
    loadBooks().catch(() => setError('Could not load books.'))
  }, [filteredParams])

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setForm(emptyBook)
    setEditingId('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    const payload = {
      ...form,
      totalCopies: Number(form.totalCopies),
      availableCopies: Number(form.availableCopies)
    }
    try {
      if (editingId) {
        await updateBook(editingId, payload)
        setMessage('Book updated successfully.')
      } else {
        await createBook(payload)
        setMessage('Book added successfully.')
      }
      resetForm()
      await loadBooks()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save book.')
    }
  }

  const startEdit = (book) => {
    setEditingId(book.id)
    setForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      categoryId: book.categoryId || 'Coding',
      departmentId: book.departmentId || 'BCA',
      semester: book.semester || '1',
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    setError('')
    setMessage('')
    try {
      await deleteBook(id)
      setMessage('Book deleted from active list.')
      await loadBooks()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete book.')
    }
  }

  const changeQuantity = async (book, delta) => {
    const availableCopies = Math.max(0, book.availableCopies + delta)
    const totalCopies = Math.max(availableCopies, book.totalCopies + delta)
    try {
      await updateBookQuantity(book.id, { totalCopies, availableCopies })
      await loadBooks()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update quantity.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#06171c] dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <Link to="/dashboard/librarian" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white" aria-label="Back to dashboard">
              <FaArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-500">Book Manager</p>
              <h1 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">All Books</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button onClick={handleLogout} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-700 dark:border-red-400/20 dark:bg-red-500/10 dark:text-red-200" aria-label="Logout">
              <FaSignOutAlt className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">
        {(message || error) && (
          <div className={`mb-5 rounded-xl px-4 py-3 text-sm font-medium ${error ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-200' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-300/10 dark:text-emerald-100'}`}>
            {error || message}
          </div>
        )}

        <section className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
          <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{editingId ? 'Edit Book' : 'Add New Book'}</h2>
              {editingId && <button type="button" onClick={resetForm} className="text-sm font-semibold text-sky-600 dark:text-sky-300">Cancel</button>}
            </div>
            <div className="mt-5 grid gap-4">
              <TextInput label="Book Name" value={form.title} onChange={(value) => handleChange('title', value)} />
              <TextInput label="Author" value={form.author} onChange={(value) => handleChange('author', value)} />
              <TextInput label="ISBN" value={form.isbn} onChange={(value) => handleChange('isbn', value)} />
              <SelectInput label="Department" value={form.departmentId} options={departments} onChange={(value) => handleChange('departmentId', value)} />
              <SelectInput label="Semester" value={form.semester} options={semesters} onChange={(value) => handleChange('semester', value)} />
              <SelectInput label="Category" value={form.categoryId} options={categories} onChange={(value) => handleChange('categoryId', value)} />
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberInput label="Total Qty" value={form.totalCopies} onChange={(value) => handleChange('totalCopies', value)} />
                <NumberInput label="Available Qty" value={form.availableCopies} onChange={(value) => handleChange('availableCopies', value)} />
              </div>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300">
                {editingId ? <FaSave className="h-4 w-4" /> : <FaPlus className="h-4 w-4" />}
                {editingId ? 'Save Book' : 'Add Book'}
              </button>
            </div>
          </form>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
            <div className="grid gap-3 lg:grid-cols-[1fr_160px_160px]">
              <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <FaSearch className="h-4 w-4 text-slate-400" />
                <input value={filters.search} onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))} className="min-w-0 flex-1 bg-transparent outline-none" placeholder="Search book or author" />
              </label>
              <select value={filters.departmentId} onChange={(e) => setFilters((prev) => ({ ...prev, departmentId: e.target.value }))} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5">
                <option value="">All Departments</option>
                {departments.map((department) => <option key={department} value={department}>{department}</option>)}
              </select>
              <select value={filters.semester} onChange={(e) => setFilters((prev) => ({ ...prev, semester: e.target.value }))} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5">
                <option value="">All Semesters</option>
                {semesters.map((semester) => <option key={semester} value={semester}>{semester} Sem</option>)}
              </select>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="py-3 pr-4">Book</th>
                    <th className="py-3 pr-4">Author</th>
                    <th className="py-3 pr-4">Dept</th>
                    <th className="py-3 pr-4">Sem</th>
                    <th className="py-3 pr-4">Qty</th>
                    <th className="py-3 pr-4">Manual Qty</th>
                    <th className="py-3 pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                  {books.map((book) => (
                    <tr key={book.id}>
                      <td className="py-3 pr-4 font-semibold text-slate-950 dark:text-white">{book.title}</td>
                      <td className="py-3 pr-4">{book.author}</td>
                      <td className="py-3 pr-4">{book.departmentId}</td>
                      <td className="py-3 pr-4">{book.semester}</td>
                      <td className="py-3 pr-4">{book.availableCopies}/{book.totalCopies}</td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => changeQuantity(book, -1)} className="h-8 w-8 rounded-full border border-slate-200 font-bold dark:border-white/10" aria-label="Decrease quantity">-</button>
                          <button onClick={() => changeQuantity(book, 1)} className="h-8 w-8 rounded-full border border-slate-200 font-bold dark:border-white/10" aria-label="Increase quantity">+</button>
                        </div>
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => startEdit(book)} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-700 dark:bg-sky-300/10 dark:text-sky-100" aria-label="Edit book">
                            <FaEdit className="h-4 w-4" />
                          </button>
                          <button onClick={() => handleDelete(book.id)} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-200" aria-label="Delete book">
                            <FaTrash className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!books.length && <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500 dark:bg-white/5 dark:text-slate-300">No books found for these filters.</p>}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function TextInput({ label, value, onChange }) {
  return (
    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">
      <span className="mb-2 block">{label}</span>
      <input required value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
    </label>
  )
}

function NumberInput({ label, value, onChange }) {
  return (
    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">
      <span className="mb-2 block">{label}</span>
      <input required min="0" type="number" value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5" />
    </label>
  )
}

function SelectInput({ label, value, options, onChange }) {
  return (
    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">
      <span className="mb-2 block">{label}</span>
      <select required value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-white/10 dark:bg-white/5">
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  )
}
