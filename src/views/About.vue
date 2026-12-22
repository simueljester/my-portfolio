<template>
  <section class="space-y-10">
    <!-- Intro -->
    <div class="grid gap-8 md:grid-cols-[2fr,1.4fr] items-start">
      <div v-reveal class="space-y-4">
        <h1 class="text-3xl font-bold">About me</h1>
        <p class="text-sm text-slate-600 md:text-base">
          I’m a full-stack web developer with a strong focus on PHP/Laravel and
          modern JavaScript frameworks such as Vue and Svelte. I care about
          clear business logic, predictable data flows, and UIs that are simple
          to use and simple to maintain.
        </p>
        <p class="text-sm text-slate-600 md:text-base">
          I’ve worked on dashboards, internal tools, public-facing websites,
          and integrations with third-party platforms. I’m comfortable working
          across the stack, from DB schema and migrations through to front-end
          components.
        </p>
      </div>

      <!-- Key facts -->
      <div
        v-reveal="140"
        class="space-y-3 rounded-xl border border-orange-100 bg-white p-5 shadow-[0_14px_40px_rgba(230,145,56,0.09)]"
      >
        <h2 class="text-sm font-semibold text-orange-700">
          Snapshot
        </h2>
        <ul class="space-y-2 text-xs text-slate-600">
          <li><span class="text-slate-500">Role:</span> Full-stack web developer</li>
          <li><span class="text-slate-500">Stack:</span> Laravel, Vue, Svelte, Tailwind, MySQL</li>
          <li><span class="text-slate-500">Strengths:</span> APIs, integrations, front-end implementation</li>
          <li><span class="text-slate-500">Work style:</span> Remote-first, async-friendly, detail-oriented</li>
        </ul>
      </div>
    </div>

    <!-- Skills -->
    <div v-reveal class="space-y-4">
      <h2 class="text-xl font-semibold">Skills & tools</h2>
      <div class="grid gap-4 md:grid-cols-3">
        <div v-reveal class="space-y-2">
          <h3 class="text-sm font-semibold text-sky-700">
            Backend
          </h3>
          <div class="flex flex-wrap gap-2 text-xs">
            <span class="badge">PHP</span>
            <span class="badge">Laravel</span>
            <span class="badge">REST APIs</span>
            <span class="badge">MySQL</span>
          </div>
        </div>

        <div v-reveal="120" class="space-y-2">
          <h3 class="text-sm font-semibold text-orange-700">
            Frontend
          </h3>
          <div class="flex flex-wrap gap-2 text-xs">
            <span class="badge">Vue</span>
            <span class="badge">Svelte</span>
            <span class="badge">Tailwind CSS</span>
            <span class="badge">JavaScript / TypeScript</span>
          </div>
        </div>

        <div v-reveal="240" class="space-y-2">
          <h3 class="text-sm font-semibold text-sky-700">
            Other
          </h3>
          <div class="flex flex-wrap gap-2 text-xs">
            <span class="badge">Git</span>
            <span class="badge">APIs & integrations</span>
            <span class="badge">Queues & jobs</span>
            <span class="badge">Remote collaboration</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Timeline -->
    <div v-reveal class="space-y-4">
      <h2 class="text-xl font-semibold">Experience overview</h2>
      <ol class="space-y-4 border-l border-sky-200 pl-4 text-sm">
        <li v-reveal class="relative">
          <span class="timeline-dot"></span>
          <div>
            <div class="flex items-center justify-between gap-2">
              <p class="font-semibold">Full-stack Developer</p>
              <span class="text-[11px] text-slate-500">2019 – Present</span>
            </div>
            <p class="mt-1 text-xs text-slate-600">
              Building and maintaining web applications, APIs, and internal tools
              with Laravel and modern JS frameworks.
            </p>
          </div>
        </li>
        <li v-reveal="120" class="relative">
          <span class="timeline-dot"></span>
          <div>
            <div class="flex items-center justify-between gap-2">
              <p class="font-semibold">Frontend & UI work</p>
              <span class="text-[11px] text-slate-500">Ongoing</span>
            </div>
            <p class="mt-1 text-xs text-slate-600">
              Implementing responsive layouts, interactive components, and
              mobile-first experiences for various projects.
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup></script>

<style scoped>
.badge {
  @apply rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-sky-700;
}
.timeline-dot {
  @apply absolute -left-[9px] mt-1 h-3 w-3 rounded-full border-2 border-orange-500 bg-white;
}
</style>
