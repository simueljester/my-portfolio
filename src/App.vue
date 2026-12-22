<script setup>
import Home from './views/Home.vue'
import Projects from './views/Projects.vue'
import About from './views/About.vue'
import Contact from './views/Contact.vue'
</script>

<template>
  <div class="site-shell min-h-screen overflow-x-hidden bg-white text-slate-800">
    <header
      class="sticky top-0 z-50 border-b border-sky-100 bg-white/90 shadow-sm backdrop-blur"
    >
      <nav class="max-w-5xl mx-auto flex items-center gap-6 px-6 py-4">
        <a href="#home" class="font-heading text-lg font-bold tracking-tight text-sky-600">
          Jester.<span class="text-orange-500">dev</span>
        </a>

        <div class="ml-auto flex items-center gap-4 text-sm font-medium text-slate-600">
          <a
            href="#home"
            class="transition hover:text-sky-600"
          >
            Home
          </a>
          <a
            href="#about"
            class="transition hover:text-sky-600"
          >
            About
          </a>
          <a
            href="#projects"
            class="transition hover:text-sky-600"
          >
            Projects
          </a>
          <a
            href="#contact"
            class="transition hover:text-sky-600"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>

    <main class="relative isolate mx-auto max-w-5xl px-6 pb-20 pt-10 md:pt-16">
      <div class="hero-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 430" preserveAspectRatio="none">
          <path
            fill="#e8f7fe"
            d="M0,64L60,85.3C120,107,240,149,360,144C480,139,600,85,720,80C840,75,960,117,1080,133.3C1200,149,1320,139,1380,133.3L1440,128V430H0Z"
          />
          <path
            fill="#039be5"
            fill-opacity="0.16"
            d="M0,160L60,149.3C120,139,240,117,360,128C480,139,600,181,720,186.7C840,192,960,160,1080,149.3C1200,139,1320,149,1380,154.7L1440,160V430H0Z"
          />
          <path
            fill="#e69138"
            fill-opacity="0.22"
            d="M0,235L80,218C160,201,320,167,480,181C640,195,800,256,960,261C1120,267,1280,219,1360,195L1440,171V430H0Z"
          />
        </svg>
      </div>

      <div id="home" class="scroll-mt-24 pb-24 md:pb-32">
        <Home />
      </div>

      <div class="wave-divider" aria-hidden="true">
        <span class="wave-divider-blue"></span>
        <span class="wave-divider-orange"></span>
      </div>

      <div id="about" class="scroll-mt-24 py-24 md:py-32">
        <About />
      </div>

      <div class="wave-divider wave-divider-reverse" aria-hidden="true">
        <span class="wave-divider-blue"></span>
        <span class="wave-divider-orange"></span>
      </div>

      <div id="projects" class="scroll-mt-24 py-24 md:py-32">
        <Projects />
      </div>

      <div class="wave-divider" aria-hidden="true">
        <span class="wave-divider-blue"></span>
        <span class="wave-divider-orange"></span>
      </div>

      <div id="contact" class="scroll-mt-24 pt-24 md:pt-32">
        <Contact />
      </div>
    </main>
  </div>
</template>
