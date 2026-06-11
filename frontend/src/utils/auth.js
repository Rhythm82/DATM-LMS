export const getToken = () => localStorage.getItem('DatmLib_token')

export const setToken = (token) => localStorage.setItem('DatmLib_token', token)

export const setUser = (user) => localStorage.setItem('DatmLib_user', JSON.stringify(user))

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('DatmLib_user')) || null
  } catch {
    return null
  }
}

export const clearAuth = () => {
  localStorage.removeItem('DatmLib_token')
  localStorage.removeItem('DatmLib_user')
}

export const removeToken = clearAuth

export const isAuthenticated = () => Boolean(getToken())
