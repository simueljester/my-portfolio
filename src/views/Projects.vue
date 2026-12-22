<script setup>
import { nextTick, onBeforeUnmount, ref } from 'vue'
import { projects } from '../data/projects'

const selectedProject = ref(null)
const modalPanel = ref(null)

let activeCard = null
let previousBodyOverflow = ''

const openProject = async (project, event) => {
  activeCard = event.currentTarget
  selectedProject.value = project
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'

  await nextTick()
  modalPanel.value?.focus()
}

const closeProject = async () => {
  selectedProject.value = null
  document.body.style.overflow = previousBodyOverflow

  await nextTick()
  activeCard?.focus()
  activeCard = null
}

onBeforeUnmount(() => {
  document.body.style.overflow = previousBodyOverflow
})
</script>

<template>
  <section class="space-y-8">
    <header v-reveal class="space-y-2">
      <h1 class="text-3xl font-bold">Some of my work</h1>
      <p class="max-w-2xl text-sm text-slate-600 md:text-base">
        Production systems, integrations, and interfaces I’ve helped build and
        maintain across enterprise, education, retail, and volunteer work.
      </p>
    </header>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(project, index) in projects"
        :key="project.title"
        v-reveal="(index % 2) * 120"
        role="button"
        tabindex="0"
        :aria-label="`View details for ${project.title}`"
        class="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-sky-100 bg-white shadow-[0_14px_40px_rgba(3,155,229,0.08)] transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_18px_45px_rgba(3,155,229,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-4"
        @click="openProject(project, $event)"
        @keydown.enter="openProject(project, $event)"
        @keydown.space.prevent="openProject(project, $event)"
      >
        <div class="flex h-52 items-center justify-center bg-gradient-to-br from-sky-50 to-orange-50 p-5">
          <img
            v-if="project.coverImage"
            :src="project.coverImage"
            :alt="`${project.title} project mockup`"
            class="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div
            v-else
            class="flex h-full w-full items-center justify-center rounded-lg border border-dashed border-sky-200 bg-white/70 px-6 text-center text-xs text-slate-500"
          >
            Project image unavailable
          </div>
        </div>

        <div class="flex min-h-32 flex-1 flex-col p-5">
          <div class="flex flex-col items-start gap-3">
            <span
              class="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700"
            >
              {{ project.category }}
            </span>
            <h2 class="text-xl font-semibold leading-snug text-slate-900">
              {{ project.title }}
            </h2>
          </div>
        </div>
      </article>
    </div>

    <Teleport to="body">
      <Transition name="project-modal">
        <div
          v-if="selectedProject"
          class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          @click.self="closeProject"
          @keydown.esc.stop="closeProject"
        >
          <div
            ref="modalPanel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabindex="-1"
            class="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl focus:outline-none"
          >
            <div class="relative flex h-64 items-center justify-center bg-gradient-to-br from-sky-50 to-orange-50 p-6 sm:h-80">
              <img
                v-if="selectedProject.coverImage"
                :src="selectedProject.coverImage"
                :alt="`${selectedProject.title} project mockup`"
                class="h-full w-full object-contain"
              />
              <div
                v-else
                class="flex h-full w-full items-center justify-center rounded-xl border border-dashed border-sky-200 bg-white/70 px-6 text-center text-sm text-slate-500"
              >
                Project image unavailable
              </div>

              <button
                type="button"
                aria-label="Close project details"
                class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-slate-700 shadow-md transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                @click="closeProject"
              >
                ×
              </button>
            </div>

            <div class="space-y-5 p-6 sm:p-8">
              <div class="flex flex-col items-start gap-3 sm:flex-row sm:justify-between">
                <h2 id="project-modal-title" class="text-2xl font-bold text-slate-900 sm:text-3xl">
                  {{ selectedProject.title }}
                </h2>
                <span
                  class="shrink-0 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm text-orange-700"
                >
                  {{ selectedProject.category }}
                </span>
              </div>

              <p class="text-base leading-relaxed text-slate-600">
                {{ selectedProject.description }}
              </p>

              <div v-if="selectedProject.technologies.length">
                <h3 class="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-800">
                  Technologies
                </h3>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="technology in selectedProject.technologies"
                    :key="technology"
                    class="rounded-full bg-sky-50 px-3 py-1.5 text-sm text-sky-700"
                  >
                    {{ technology }}
                  </span>
                </div>
              </div>

              <a
                v-if="selectedProject.url"
                :href="selectedProject.url"
                target="_blank"
                rel="noreferrer"
                class="inline-flex rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                Visit site
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.project-modal-enter-active,
.project-modal-leave-active {
  transition: opacity 200ms ease;
}

.project-modal-enter-active [role='dialog'],
.project-modal-leave-active [role='dialog'] {
  transition:
    opacity 200ms ease,
    transform 200ms ease;
}

.project-modal-enter-from,
.project-modal-leave-to,
.project-modal-enter-from [role='dialog'],
.project-modal-leave-to [role='dialog'] {
  opacity: 0;
}

.project-modal-enter-from [role='dialog'],
.project-modal-leave-to [role='dialog'] {
  transform: translateY(16px) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .project-modal-enter-active,
  .project-modal-leave-active,
  .project-modal-enter-active [role='dialog'],
  .project-modal-leave-active [role='dialog'] {
    transition: none;
  }
}
</style>
