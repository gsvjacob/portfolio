import { useEffect, useState } from 'react'
import './BackToTop.css'

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 600)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  return (
    <a
      className={`back-to-top${visible ? ' back-to-top--visible' : ''}`}
      href="#inicio"
      aria-label="Voltar ao início"
    >
      ↑
    </a>
  )
}

export default BackToTop
