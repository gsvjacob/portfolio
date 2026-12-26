import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('[data-reveal]').forEach((element) => {
        element.classList.add('is-visible')
      })
      return undefined
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    const registerElements = () => {
      document.querySelectorAll('[data-reveal]:not(.reveal-registered)').forEach((element, index) => {
        element.classList.add('reveal-registered')

        const siblings = element.parentElement
          ? [...element.parentElement.querySelectorAll(':scope > [data-reveal]')]
          : []
        const siblingIndex = siblings.indexOf(element)

        if (siblings.length > 1) {
          element.style.setProperty('--reveal-delay', `${Math.max(0, siblingIndex) * 90}ms`)
        } else {
          element.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`)
        }

        revealObserver.observe(element)
      })
    }

    registerElements()

    const mutationObserver = new MutationObserver(registerElements)
    mutationObserver.observe(document.getElementById('root') || document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      revealObserver.disconnect()
      mutationObserver.disconnect()
    }
  }, [])
}
