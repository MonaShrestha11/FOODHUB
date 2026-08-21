import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)
const storageKey = 'foodhub-user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey))
    } catch {
      return null
    }
  })

  const signIn = ({ name, email }) => {
    const nextUser = { name: name || email.split('@')[0], email }
    localStorage.setItem(storageKey, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const signOut = () => {
    localStorage.removeItem(storageKey)
    setUser(null)
  }

  const updateProfile = ({ name, email, phone, address }) => {
    const nextUser = { ...user, name: name.trim(), email: email.trim(), phone: phone.trim(), address: address.trim() }
    localStorage.setItem(storageKey, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  return <AuthContext.Provider value={{ user, signIn, signOut, updateProfile }}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
