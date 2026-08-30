import { createContext, useContext, useState, useMemo } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [username, setUsername] = useState(() => localStorage.getItem('username'))

  const value = useMemo(
    () => ({
      token,
      username,
      login: (newToken, newUsername) => {
        localStorage.setItem('token', newToken)
        localStorage.setItem('username', newUsername)
        setToken(newToken)
        setUsername(newUsername)
      },
      logout: () => {
        localStorage.removeItem('token')
        localStorage.removeItem('username')
        setToken(null)
        setUsername(null)
      },
    }),
    [token, username]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
