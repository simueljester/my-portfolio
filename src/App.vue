<script setup>
import { ref, onMounted, watch } from 'vue'

const theme = ref('dark')

const applyTheme = (value) => {
  const root = document.documentElement
  if (value === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  localStorage.setItem('theme', value)
}

onMounted(() => {
  const stored = localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') {
    theme.value = stored
  } else {
    // fallback to system preference
    const prefersDark = window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    theme.value = prefersDark ? 'dark' : 'light'
  }
  applyTheme(theme.value)
})

watch(theme, (val) => {
  applyTheme(val)
})

const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <div
    class="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100"
  >
    <header
      class="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80"
    >
      <nav class="max-w-5xl mx-auto flex items-center gap-6 px-6 py-4">
        <div class="font-bold text-lg tracking-tight">
          Jester.<span class="text-emerald-500 dark:text-emerald-400">dev</span>
        </div>

        <div class="ml-auto flex items-center gap-4 text-sm">
          <router-link
            to="/"
            class="hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            Home
          </router-link>
          <router-link
            to="/projects"
            class="hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            Projects
          </router-link>
          <router-link
            to="/about"
            class="hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            About
          </router-link>
          <router-link
            to="/contact"
            class="hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            Contact
          </router-link>

          <!-- theme toggle -->
          <button
            type="button"
            @click="toggleTheme"
            class="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-xs text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
          >
            <span v-if="theme === 'dark'">🌙</span>
            <span v-else>☀️</span>
          </button>
        </div>
      </nav>
    </header>

    <main class="max-w-5xl mx-auto px-6 py-10">
      <router-view />
    </main>
  </div>
</template>
