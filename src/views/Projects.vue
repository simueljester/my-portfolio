<script setup>
const projects = [
  {
    title: 'Next15 Finance',
    stack: ['Laravel', 'Tailwind', 'MySQL'],
    description:
      'Personal finance tracker centered on pay cycles, upcoming expenses, and insights for better budgeting.',
    role: 'Full-stack developer',
    link: '#',
  },
  {
    title: 'BayaniHub',
    stack: ['Laravel', 'SvelteKit', 'API'],
    description:
      'Fundraising platform for campaigns and stories, with mobile-first flows and a streamlined donation process.',
    role: 'Backend & frontend',
    link: '#',
  },
  {
    title: 'SM Malls Coupon Swipe',
    stack: ['Svelte', 'WebView', 'Mobile-first'],
    description:
      'Swipe-based coupon experience embedded in a Flutter app, focused on smooth mobile interaction.',
    role: 'Frontend developer',
    link: '#',
  },
  {
    title: 'LMS Chat & Issue Tracker',
    stack: ['Laravel', 'WebSockets', 'Redis'],
    description:
      'Real-time chat and integrated issue tracking for a learning management system handling large datasets.',
    role: 'Backend & integrations',
    link: '#',
  },
]
</script>

<template>
  <section class="space-y-8">
    <header class="space-y-2">
      <h1 class="text-3xl font-bold">Selected projects</h1>
      <p class="text-slate-600 dark:text-slate-300 text-sm md:text-base max-w-2xl">
        A sample of the systems and interfaces I’ve worked on. Focus areas:
        clean architecture, clear APIs, and practical UX.
      </p>
    </header>

    <div class="grid gap-6 md:grid-cols-2">
      <article
        v-for="project in projects"
        :key="project.title"
        class="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-500/80 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div class="flex items-start justify-between gap-3">
          <h2 class="text-lg font-semibold">
            {{ project.title }}
          </h2>
          <span
            class="rounded-full border border-slate-300 px-3 py-1 text-[11px] uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:text-slate-300"
          >
            {{ project.role }}
          </span>
        </div>

        <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">
          {{ project.description }}
        </p>

        <div class="mt-4 flex flex-wrap gap-2">
          <span
            v-for="tech in project.stack"
            :key="tech"
            class="rounded-full bg-slate-100 px-3 py-1 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {{ tech }}
          </span>
        </div>

        <div class="mt-4 pt-2">
          <a
            v-if="project.link && project.link !== '#'"
            :href="project.link"
            target="_blank"
            rel="noreferrer"
            class="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            View project →
          </a>
          <span
            v-else
            class="text-[11px] text-slate-500 italic dark:text-slate-400"
          >
            Link coming soon
          </span>
        </div>
      </article>
    </div>
  </section>
</template>
