<template>
  <section class="space-y-8">
    <header v-reveal class="space-y-2">
      <h1 class="text-3xl font-bold">Contact</h1>
      <p class="max-w-xl text-sm text-slate-600 md:text-base">
        If you’d like to discuss a role, project, or collaboration, feel free
        to reach out using the details below. I’m open to remote work and
        async-friendly teams.
      </p>
    </header>

    <div class="grid gap-8 md:grid-cols-[1.3fr,1.7fr] items-start">
      <!-- Direct info -->
      <div
        v-reveal
        class="space-y-4 rounded-xl border border-sky-100 bg-white p-5 shadow-[0_14px_40px_rgba(3,155,229,0.09)]"
      >
        <h2 class="text-sm font-semibold text-sky-700">
          Direct details
        </h2>
        <ul class="space-y-3 text-sm text-slate-700">
          <li>
            <span class="block text-xs uppercase tracking-wide text-slate-500">Email</span>
            <a
              href="mailto:you@example.com"
              class="text-sky-600 hover:underline"
            >
              you@example.com
            </a>
          </li>
          <li>
            <span class="block text-xs uppercase tracking-wide text-slate-500">Location</span>
            <span>Philippines • Remote-friendly</span>
          </li>
          <li>
            <span class="block text-xs uppercase tracking-wide text-slate-500">Preferred work</span>
            <span>Full-stack or frontend roles with modern web stack.</span>
          </li>
        </ul>
      </div>

      <!-- Form (UI only) -->
      <div
        v-reveal="140"
        class="rounded-xl border border-orange-100 bg-white p-5 shadow-[0_14px_40px_rgba(230,145,56,0.09)]"
      >
        <h2 class="mb-4 text-sm font-semibold text-orange-700">
          Quick message
        </h2>
        <form class="space-y-4" @submit.prevent>
          <div class="space-y-1">
            <label class="text-xs text-slate-700">Name</label>
            <input
              type="text"
              class="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              placeholder="Your name"
            />
          </div>
          <div class="space-y-1">
            <label class="text-xs text-slate-700">Email</label>
            <input
              type="email"
              class="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              placeholder="you@example.com"
            />
          </div>
          <div class="space-y-1">
            <label class="text-xs text-slate-700">Message</label>
            <textarea
              rows="4"
              class="w-full resize-none rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              placeholder="Tell me a bit about what you have in mind."
            ></textarea>
          </div>
          <button
            type="submit"
            class="inline-flex items-center rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-400"
          >
            Submit (UI only)
          </button>
          <p class="mt-1 text-[11px] text-slate-500">
            This form is currently for demo purposes only. Replace with your preferred
            form handler or backend.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup></script>
