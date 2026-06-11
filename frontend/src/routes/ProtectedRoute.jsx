import { Navigate } from 'react-router-dom'
import { getUser, isAuthenticated } from '../utils/auth'
 
export default function ProtectedRoute({ children, role }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }
  if (role && getUser()?.role !== role) {
    return <Navigate to="/" replace />
  }
  return children
}
