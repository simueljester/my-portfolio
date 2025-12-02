<template>
  <section class="space-y-8">
    <header class="space-y-2">
      <h1 class="text-3xl font-bold">Contact</h1>
      <p class="text-slate-600 dark:text-slate-300 text-sm md:text-base max-w-xl">
        If you’d like to discuss a role, project, or collaboration, feel free
        to reach out using the details below. I’m open to remote work and
        async-friendly teams.
      </p>
    </header>

    <div class="grid gap-8 md:grid-cols-[1.3fr,1.7fr] items-start">
      <!-- Direct info -->
      <div
        class="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
      >
        <h2 class="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Direct details
        </h2>
        <ul class="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <li>
            <span class="block text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Email</span>
            <a
              href="mailto:you@example.com"
              class="text-emerald-600 hover:underline dark:text-emerald-400"
            >
              you@example.com
            </a>
          </li>
          <li>
            <span class="block text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Location</span>
            <span>Philippines • Remote-friendly</span>
          </li>
          <li>
            <span class="block text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Preferred work</span>
            <span>Full-stack or frontend roles with modern web stack.</span>
          </li>
        </ul>
      </div>

      <!-- Form (UI only) -->
      <div
        class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
      >
        <h2 class="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Quick message
        </h2>
        <form class="space-y-4" @submit.prevent>
          <div class="space-y-1">
            <label class="text-xs text-slate-700 dark:text-slate-300">Name</label>
            <input
              type="text"
              class="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-emerald-400"
              placeholder="Your name"
            />
          </div>
          <div class="space-y-1">
            <label class="text-xs text-slate-700 dark:text-slate-300">Email</label>
            <input
              type="email"
              class="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-emerald-400"
              placeholder="you@example.com"
            />
          </div>
          <div class="space-y-1">
            <label class="text-xs text-slate-700 dark:text-slate-300">Message</label>
            <textarea
              rows="4"
              class="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 resize-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-emerald-400"
              placeholder="Tell me a bit about what you have in mind."
            ></textarea>
          </div>
          <button
            type="submit"
            class="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-slate-50 hover:bg-emerald-500 transition dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
          >
            Submit (UI only)
          </button>
          <p class="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            This form is currently for demo purposes only. Replace with your preferred
            form handler or backend.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup></script>
