/**
 * plugins/reveal.ts
 *
 * `v-reveal` directive: fades, lifts and un-blurs an element the first time
 * it scrolls into view. Pass a number to stagger siblings, e.g.
 * `v-reveal="i * 80"` delays that element by i × 80ms.
 *
 * Visitors with prefers-reduced-motion get the content immediately (the
 * matching CSS in styles/main.scss also disables the transition).
 */
import type { Directive } from 'vue'

const observed = new WeakMap<Element, IntersectionObserver>()

export const reveal: Directive<HTMLElement, number | undefined> = {
  mounted (el, binding) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) {
      return
    }

    el.classList.add('reveal')
    if (binding.value) {
      el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
          observed.delete(el)
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 })

    observer.observe(el)
    observed.set(el, observer)
  },

  unmounted (el) {
    observed.get(el)?.disconnect()
    observed.delete(el)
  },
}

// Registered globally in plugins/index.ts; this lets vue-tsc type-check
// `v-reveal` in templates.
declare module 'vue' {
  interface GlobalDirectives {
    vReveal: typeof reveal
  }
}
