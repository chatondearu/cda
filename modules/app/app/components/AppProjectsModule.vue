<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

/** Lead project in a large module, the others in a dense cluster (PRD-85 F5, F10). */
const props = defineProps<{ projects: ProjectsCollectionItem[] }>()

const { t } = useI18n()
const localePath = useLocalePath()
const contentLocale = useProjectsLocale()

const lead = computed(() => props.projects.find(project => project.lead))
const others = computed(() => props.projects.filter(project => project !== lead.value))
</script>

<template>
  <div
    class="grid gap-2"
    :class="others.length ? 'lg:grid-cols-[3fr_2fr]' : ''"
  >
    <article
      v-if="lead"
      class="relative min-w-0 flex flex-col gap-4 bg-surface_container_highest p-6 md:p-8"
    >
      <HudCornerMarks />
      <div class="flex items-center justify-between gap-3">
        <span class="text-[0.6875rem] text-on_surface_variant tracking-widest font-mono">{{ lead.ref }}</span>
        <UiStatusChip
          v-if="lead.status"
          size="md"
          variant="secondary"
          :label="t(`projects.status.${lead.status}`)"
        />
      </div>
      <h3 class="break-words text-3xl text-primary font-black tracking-widest uppercase md:text-5xl">
        {{ lead.title }}
      </h3>
      <p
        :lang="contentLocale"
        class="max-w-2xl text-base text-on_surface leading-relaxed"
      >
        {{ lead.tagline }}
      </p>
      <p
        v-if="lead.stack?.length"
        class="text-[0.6875rem] text-on_surface_variant leading-5 tracking-widest font-mono uppercase"
      >
        {{ t('projects.stack') }}: {{ lead.stack.join(' · ') }}
      </p>
      <div class="mt-2 flex flex-wrap items-center gap-3">
        <UiButton :to="`/projects/${lead.slug}`">
          {{ t('projects.openSheet') }}
        </UiButton>
        <UiButton
          v-if="lead.links?.repo"
          variant="tertiary"
          marker
          :href="lead.links.repo"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('projects.links.repo') }}
        </UiButton>
      </div>
    </article>

    <ul
      v-if="others.length"
      class="min-w-0 flex flex-col gap-2"
    >
      <li
        v-for="project in others"
        :key="project.slug"
        class="flex-1"
      >
        <NuxtLink
          v-if="project.visibility === 'public'"
          :to="localePath(`/projects/${project.slug}`)"
          class="h-full flex flex-col gap-2 bg-surface_container p-4 transition-none hover:bg-surface_container_high"
        >
          <span class="flex items-center justify-between gap-3">
            <span class="text-[0.6875rem] text-on_surface_variant tracking-widest font-mono">{{ project.ref }}</span>
            <UiStatusChip
              v-if="project.status"
              size="md"
              variant="secondary"
              :label="t(`projects.status.${project.status}`)"
            />
          </span>
          <span class="break-words text-lg text-primary font-black tracking-widest uppercase">{{ project.title }}</span>
          <span
            :lang="contentLocale"
            class="text-sm text-on_surface_variant leading-relaxed"
          >{{ project.tagline }}</span>
        </NuxtLink>
        <div
          v-else
          class="h-full flex flex-col gap-2 bg-surface_container_low p-4"
        >
          <span class="flex items-center justify-between gap-3">
            <span class="text-[0.6875rem] text-on_surface_variant tracking-widest font-mono">{{ project.ref }}</span>
            <UiStatusChip
              size="md"
              variant="neutral"
              :label="t('projects.status.standby')"
            />
          </span>
          <span class="break-words text-lg text-primary font-black tracking-widest uppercase">{{ project.title }}</span>
          <span class="text-sm text-on_surface_variant leading-relaxed">{{ t('projects.comingSoon') }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>
