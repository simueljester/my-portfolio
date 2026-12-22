import { createApp } from 'vue'
import App from './App.vue'
import './style.css' // ⬅️ this wires Tailwind in

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const revealObserver = !prefersReducedMotion && 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px',
    })
  : null

const app = createApp(App)

app.directive('reveal', {
  mounted(element, binding) {
    element.classList.add('reveal-item')

    if (binding.modifiers.scale) {
      element.classList.add('reveal-scale')
    }

    const delay = Number(binding.value ?? 0)
    element.style.setProperty('--reveal-delay', `${delay}ms`)

    if (revealObserver) {
      revealObserver.observe(element)
    } else {
      element.classList.add('reveal-visible')
    }
  },
  unmounted(element) {
    revealObserver?.unobserve(element)
  },
})

app.mount('#app')
