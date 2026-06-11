import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('DatmLib_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const registerStudent = async (payload) => {
  const response = await api.post('/auth/student/register', payload)
  return response.data
}

export const registerLibrarian = async (payload) => {
  const response = await api.post('/auth/librarian/register', payload)
  return response.data
}

export const loginStudent = async (payload) => {
  const response = await api.post('/auth/student/login', payload)
  return response.data
}

export const loginLibrarian = async (payload) => {
  const response = await api.post('/auth/librarian/login', payload)
  return response.data
}

export const getLibrarianStats = async () => {
  const response = await api.get('/librarian/dashboard/stats')
  return response.data
}

export const getBooks = async (params = {}) => {
  const response = await api.get('/librarian/books', { params })
  return response.data
}

export const createBook = async (payload) => {
  const response = await api.post('/librarian/books', payload)
  return response.data
}

export const updateBook = async (id, payload) => {
  const response = await api.put(`/librarian/books/${id}`, payload)
  return response.data
}

export const deleteBook = async (id) => {
  const response = await api.delete(`/librarian/books/${id}`)
  return response.data
}

export const updateBookQuantity = async (id, payload) => {
  const response = await api.put(`/librarian/books/${id}/quantity`, payload)
  return response.data
}

export const getIssuedBooks = async (params = {}) => {
  const response = await api.get('/librarian/issued-books', { params })
  return response.data
}

export const issueBook = async (payload) => {
  const response = await api.post('/librarian/issued-books', payload)
  return response.data
}

export const returnIssuedBook = async (id) => {
  const response = await api.post(`/librarian/issued-books/${id}/return`)
  return response.data
}

export const getMyIssuedBooks = async () => {
  const response = await api.get('/student/issued-books')
  return response.data
}

export default api
