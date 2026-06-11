import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import LibrarianBooksPage from './pages/LibrarianBooksPage'
import LibrarianDashboard from './pages/LibrarianDashboard'
import StudentDashboard from './pages/StudentDashboard'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#06171c] dark:text-slate-100">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard/student"
          element={
            <ProtectedRoute role="STUDENT">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/librarian"
          element={
            <ProtectedRoute role="LIBRARIAN">
              <LibrarianDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/librarian/books"
          element={
            <ProtectedRoute role="LIBRARIAN">
              <LibrarianBooksPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
