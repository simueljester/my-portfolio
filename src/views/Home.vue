<template>
  <section class="space-y-10">
    <!-- Hero -->
  <!-- Hero with Image -->
  <div class="grid gap-8 md:gap-1  md:grid-cols-2 items-center">
    <!-- Left: Image -->
    <div v-reveal.scale class="flex justify-center ">
      <img
        src="/images/hero-photo.jpeg"
        alt="Jester"
        class="h-48 w-48 rounded-full border-4 border-white bg-gradient-to-br from-sky-500 to-orange-300 object-cover shadow-[0_20px_55px_rgba(3,155,229,0.28)] ring-4 ring-sky-200 md:h-64 md:w-64"

      />
    </div>

    <!-- Right: Content -->
    <div v-reveal="120" class="space-y-3">
      <h1 class="text-4xl md:text-5xl font-heading font-bold leading-tight">
        Hi, I’m
        <span class="text-sky-600">Jester</span>
        —<br />
        a full-stack developer.
      </h1>

      <p class="max-w-2xl text-sm text-slate-600 md:text-base">
        I work primarily with Laravel, Vue, Svelte, and modern JS tooling.
        My focus is on maintainable architecture, clear APIs, and UI that
        actually works on the devices people use.
      </p>

      <div class="flex flex-wrap gap-3">
        <a
          href="#projects"
          class="inline-flex items-center rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500"
        >
          View projects
        </a>
        <a
          href="#contact"
          class="inline-flex items-center rounded-md border border-orange-400 bg-white/80 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
        >
          Get in touch
        </a>
      </div>
    </div>
  </div>

    <!-- Quick stats -->
    <div class="grid gap-4 md:grid-cols-3">
      <div
        v-reveal
        class="rounded-xl border border-sky-100 bg-white/90 p-4 shadow-[0_14px_40px_rgba(3,155,229,0.09)]"
      >
        <div class="text-xs uppercase tracking-wide text-sky-700">
          Experience
        </div>
        <div class="mt-2 text-2xl font-semibold">
          5+ <span class="text-sm font-normal text-slate-500">years</span>
        </div>
        <p class="mt-2 text-xs text-slate-600">
          Building web apps using PHP/Laravel, Vue, Svelte, and vanilla JS.
        </p>
      </div>

      <div
        v-reveal="120"
        class="rounded-xl border border-orange-100 bg-white/90 p-4 shadow-[0_14px_40px_rgba(230,145,56,0.09)]"
      >
        <div class="text-xs uppercase tracking-wide text-orange-700">
          Focus
        </div>
        <div class="mt-2 text-lg font-semibold">
          Full-stack product development
        </div>
        <p class="mt-2 text-xs text-slate-600">
          From database schema and APIs to responsive UI and UX details.
        </p>
      </div>

      <div
        v-reveal="240"
        class="rounded-xl border border-sky-100 bg-white/90 p-4 shadow-[0_14px_40px_rgba(3,155,229,0.09)]"
      >
        <div class="text-xs uppercase tracking-wide text-sky-700">
          Location
        </div>
        <div class="mt-2 text-lg font-semibold">
          Remote • Philippines
        </div>
        <p class="mt-2 text-xs text-slate-600">
          Comfortable working async with global teams and distributed setups.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup></script>
