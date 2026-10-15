import { useEffect } from 'react'

// Elements animated even without an explicit data-reveal attribute.
const AUTO_SELECTOR = 'main section h2, main article, main figure, main form, main table'
const STAGGER_MS = 90

/**
 * Scroll-triggered entrance animations.
 * Mark elements with data-reveal="up | down | left | right | zoom | fade"; common elements
 * (headings, cards, forms, tables) are picked up automatically with "up".
 * Siblings revealed together get a small stagger. Styles live in index.css (.reveal).
 */
export default function useScrollReveal(key) {
  useEffect(() => {
    const main = document.querySelector('main')
    if (!main || !('IntersectionObserver' in window)) return

    const explicit = [...main.querySelectorAll('[data-reveal]')]
    const auto = [...main.querySelectorAll(AUTO_SELECTOR)].filter(
      (el) =>
        !el.hasAttribute('data-reveal') &&
        !el.querySelector('[data-reveal]') &&
        !el.parentElement.closest('[data-reveal], .reveal'),
    )
    auto.forEach((el) => el.setAttribute('data-reveal', 'up'))
    const targets = [...explicit, ...auto]

    // Stagger elements that share a parent (grid / list items).
    const groups = new Map()
    targets.forEach((el) => {
      const list = groups.get(el.parentElement) ?? []
      list.push(el)
      groups.set(el.parentElement, list)
    })
    groups.forEach((list) => {
      if (list.length < 2) return
      list.forEach((el, i) => el.style.setProperty('--reveal-delay', `${(i % 4) * STAGGER_MS}ms`))
    })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    targets.forEach((el) => {
      el.classList.add('reveal')
      io.observe(el)
    })

    return () => io.disconnect()
  }, [key])
}
