'use client'
import { useState, createContext, useContext, useCallback, useMemo } from 'react'
import Nav from './Nav'
import Footer from './Footer'
import Icon from './Icon'

export const ModalContext = createContext(null)
export const ToastContext = createContext(null)

export function useModal() { return useContext(ModalContext) }
export function useToast() { return useContext(ToastContext) }

export default function Providers({ children }) {
  const [modals, setModals]         = useState({})
  const [activeModal, setActiveModal] = useState(null)
  const [toasts, setToasts]         = useState([])

  const registerModal = useCallback((key, data) => {
    setModals(prev => ({ ...prev, [key]: data }))
  }, [])

  const openModal  = useCallback((key) => setActiveModal(key), [])
  const closeModal = useCallback(() => setActiveModal(null), [])

  const showToast = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, msg, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }, [])

  const modalCtx = useMemo(
    () => ({ registerModal, openModal, closeModal }),
    [registerModal, openModal, closeModal]
  )

  const currentModal = activeModal ? modals[activeModal] : null

  return (
    <ModalContext.Provider value={modalCtx}>
      <ToastContext.Provider value={{ showToast }}>
        <Nav />
        <main>{children}</main>
        <Footer />

        {/* Modal overlay */}
        <div
          className={`modal-overlay${activeModal ? ' open' : ''}`}
          onClick={e => { if (e.target === e.currentTarget) closeModal() }}
        >
          {currentModal && (
            <div className="modal-box">
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '2px solid #1a1a2e', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                  {currentModal.icon && <span style={{ fontSize: '1.5rem' }}>{currentModal.icon}</span>}
                  <h3 style={{ fontFamily: 'var(--font-outfit,Outfit,sans-serif)', fontSize: '1.15rem', fontWeight: 800 }}>{currentModal.title}</h3>
                </div>
                <button onClick={closeModal} style={{ background: 'none', border: 'none', fontSize: '1.75rem', cursor: 'pointer', lineHeight: 1, color: '#6b7280' }}>×</button>
              </div>
              <div
                style={{ padding: '1.5rem' }}
                dangerouslySetInnerHTML={{ __html: currentModal.body }}
              />
              {currentModal.cta && (
                <div style={{ padding: '0 1.5rem 1.5rem' }}>
                  <a href="/contact" className="btn-candy btn-candy--accent">{currentModal.cta}</a>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Toast container */}
        <div className="toast-container">
          {toasts.map(t => (
            <div key={t.id} className={`toast-item ${t.type}`}>
              <Icon name={t.type === 'success' ? 'check' : 'alert'} size={16} />
              {t.msg}
            </div>
          ))}
        </div>
      </ToastContext.Provider>
    </ModalContext.Provider>
  )
}
