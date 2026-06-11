import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaUserGraduate } from 'react-icons/fa'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import RoleToggle from '../components/RoleToggle'
import { registerLibrarian, registerStudent } from '../api/api'

export default function SignupPage() {
  const navigate = useNavigate()
  const [role, setRole] = useState('STUDENT')
  const [form, setForm] = useState({ name: '', rollNumber: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const data = role === 'LIBRARIAN' ? await registerLibrarian(form) : await registerStudent(form)
      setSuccess(data.message || `${role === 'LIBRARIAN' ? 'Librarian' : 'Student'} registered successfully`)
      setTimeout(() => navigate('/login'), 900)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not register student. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#06171c] dark:text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid gap-12 lg:grid-cols-[0.9fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700 dark:bg-emerald-300/10 dark:text-emerald-200">Create your account</span>
            <h1 className="text-4xl font-semibold leading-tight text-slate-950 dark:text-white md:text-5xl">Join DatmLib and manage library requests with ease.</h1>
            <p className="max-w-xl text-slate-600 dark:text-slate-300">Register as a student to search books, request issues, and access a protected dashboard backed by Spring Boot and JWT authentication.</p>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-black/20">
              <p className="font-semibold text-slate-950 dark:text-white">Already a member?</p>
              <Link to="/login" className="text-sky-600 transition hover:text-emerald-600 dark:text-sky-300">Login here</Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-2xl shadow-sky-900/10 dark:border-white/10 dark:bg-slate-950/90 dark:shadow-black/30">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-600 dark:bg-sky-300/10 dark:text-sky-200">
                  <FaUserGraduate className="h-5 w-5" />
                </span>
                <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Signup</h2>
              </div>
              <RoleToggle role={role} onChange={setRole} />
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
                {['name', 'rollNumber', 'email', 'password'].map((field) => (
                  <label key={field} className="block text-sm font-medium text-slate-600 dark:text-slate-300">
                    <span className="mb-2 block">{field === 'rollNumber' ? (role === 'LIBRARIAN' ? 'Staff ID' : 'Roll Number') : field.charAt(0).toUpperCase() + field.slice(1)}</span>
                    <input
                      required
                      type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
                    />
                  </label>
                ))}
                {success && (
                  <p className="flex items-center gap-2 rounded-2xl bg-emerald-100 px-4 py-3 text-sm text-emerald-800 dark:bg-emerald-300/10 dark:text-emerald-100">
                    <FaCheckCircle className="h-4 w-4" />
                    {success}
                  </p>
                )}
                {error && <p className="rounded-2xl bg-red-100 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-200">{error}</p>}
                <button type="submit" disabled={loading} className="w-full rounded-full bg-sky-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60">
                  {loading ? 'Creating account...' : 'Create account'}
                </button>
              </form>
          </div>
        </motion.section>
      </main>
      <Footer />
    </div>
  )
}
