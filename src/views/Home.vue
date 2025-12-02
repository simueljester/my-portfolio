<template>
  <section class="space-y-10">
    <!-- Badge -->
    <div
      class="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-emerald-500 dark:text-emerald-300"
    >
      <span>Portfolio</span>
      <span class="h-1 w-1 rounded-full bg-emerald-500"></span>
      <span>2025</span>
    </div>

    <!-- Hero -->
  <!-- Hero with Image -->
  <div class="grid gap-8 md:gap-1  md:grid-cols-2 items-center">
    <!-- Left: Image -->
    <div class="flex justify-center ">
      <img
        src="/images/me-avatar.png"
        alt="Jester"
        class="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover
        bg-gradient-to-br from-emerald-600 to-slate-200
        dark:from-emerald-400 dark:to-slate-300
        border-4 border-emerald-300  dark:border-green-500"

      />
    </div>

    <!-- Right: Content -->
    <div class="space-y-3">
      <h1 class="text-4xl md:text-5xl font-heading font-bold leading-tight">
        Hi, I’m
        <span class="text-emerald-600 dark:text-emerald-400">Jester</span>
        —<br />
        a full-stack developer.
      </h1>

      <p class="text-slate-600 dark:text-slate-300 max-w-2xl text-sm md:text-base">
        I work primarily with Laravel, Vue, Svelte, and modern JS tooling.
        My focus is on maintainable architecture, clear APIs, and UI that
        actually works on the devices people use.
      </p>

      <div class="flex flex-wrap gap-3">
        <router-link
          to="/projects"
          class="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-slate-50 hover:bg-emerald-500 transition dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
        >
          View projects
        </router-link>
        <router-link
          to="/contact"
          class="inline-flex items-center rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:border-emerald-500 hover:text-emerald-600 transition dark:border-slate-600 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
        >
          Get in touch
        </router-link>
      </div>
    </div>
  </div>

    <!-- Quick stats -->
    <div class="grid gap-4 md:grid-cols-3">
      <div
        class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Experience
        </div>
        <div class="mt-2 text-2xl font-semibold">
          5+ <span class="text-sm font-normal text-slate-500 dark:text-slate-400">years</span>
        </div>
        <p class="mt-2 text-xs text-slate-600 dark:text-slate-400">
          Building web apps using PHP/Laravel, Vue, Svelte, and vanilla JS.
        </p>
      </div>

      <div
        class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Focus
        </div>
        <div class="mt-2 text-lg font-semibold">
          Full-stack product development
        </div>
        <p class="mt-2 text-xs text-slate-600 dark:text-slate-400">
          From database schema and APIs to responsive UI and UX details.
        </p>
      </div>

      <div
        class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div class="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Location
        </div>
        <div class="mt-2 text-lg font-semibold">
          Remote • Philippines
        </div>
        <p class="mt-2 text-xs text-slate-600 dark:text-slate-400">
          Comfortable working async with global teams and distributed setups.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup></script>
