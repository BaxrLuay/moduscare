'use client'
import { useState, createContext, useContext, useCallback } from 'react'
import Nav from './Nav'
import Footer from './Footer'
import Icon from './Icon'

export const ToastContext = createContext(null)

export function useToast() { return useContext(ToastContext) }

export default function Providers({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, msg, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main">{children}</main>
      <Footer />

      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast-item ${t.type}`}>
            <Icon name={t.type === 'success' ? 'check' : 'alert'} size={16} />
            {t.msg}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
