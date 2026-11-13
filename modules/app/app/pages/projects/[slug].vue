<script setup lang="ts">
const { t } = useI18n()
const { t: tPage } = useI18n({ useScope: 'local' })
const route = useRoute()
const localePath = useLocalePath()
const contentLocale = useProjectsLocale()
const { data: projects } = await useProjectsList()

// A teaser has no page: only public entries can be opened (F8).
const publicProjects = computed(() => projects.value.filter(project => project.visibility === 'public'))
const project = computed(() => publicProjects.value.find(entry => entry.slug === String(route.params.slug)))

if (import.meta.server && !project.value)
  setResponseStatus(useRequestEvent()!, 404)

const specRows = computed(() => {
  const entry = project.value
  if (!entry)
    return []

  return [
    { key: tPage('spec.role'), value: entry.role },
    { key: t('projects.stack'), value: entry.stack?.join(' · ') },
    { key: tPage('spec.started'), value: entry.started },
    { key: tPage('spec.status'), value: entry.status ? t(`projects.status.${entry.status}`) : undefined },
    { key: tPage('spec.license'), value: entry.license },
  ].filter((row): row is { key: string, value: string } => Boolean(row.value))
})

const links = computed(() => {
  const entry = project.value?.links
  return (['site', 'repo', 'docs'] as const).flatMap((id) => {
    const href = entry?.[id]
    return href ? [{ id, href }] : []
  })
})

const related = computed(() =>
  publicProjects.value.filter(entry => project.value?.related?.includes(entry.slug)),
)

usePageSeo({
  title: () => project.value
    ? `${project.value.title} // ${tPage('seoSuffix')}`
    : `${t('common.notFound')} // ${tPage('seoSuffix')}`,
  description: () => project.value?.tagline ?? tPage('missing'),
})
</script>

<template>
  <section class="px-4 py-12 md:px-14">
    <article v-if="project">
      <header class="mb-8 flex flex-col gap-3">
        <div class="flex items-center justify-between gap-3">
          <span class="text-[0.6875rem] text-on_surface_variant tracking-widest font-mono">{{ project.ref }}</span>
          <UiStatusChip
            v-if="project.status"
            size="md"
            variant="secondary"
            :label="t(`projects.status.${project.status}`)"
          />
        </div>
        <h2 class="break-words text-3xl text-primary font-black tracking-widest uppercase md:text-5xl">
          {{ project.title }}
        </h2>
        <p
          :lang="contentLocale"
          class="max-w-2xl text-base text-on_surface leading-relaxed md:text-lg"
        >
          {{ project.tagline }}
        </p>
      </header>

      <img
        v-if="project.image"
        :src="project.image"
        :alt="project.title"
        class="mb-8 max-w-3xl w-full"
      >

      <div class="grid items-start gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <HudSpecLabel
          readable
          :title="tPage('spec.title')"
          :rows="specRows"
        />
        <div
          :lang="contentLocale"
          class="max-w-2xl min-w-0 break-words text-sm text-on_surface leading-relaxed [&_h3:first-of-type]:mt-0 [&_h3]:mb-3 [&_h3]:mt-8 [&_li]:mb-2 [&_ul]:list-square [&_ul]:pl-5 [&_h3]:text-base [&_h3]:text-primary [&_a]:text-inherit [&_h3]:font-black [&_h3]:tracking-widest [&_h3]:uppercase"
        >
          <ContentRenderer :value="project" />
        </div>
      </div>

      <div
        v-if="links.length"
        class="mt-10 flex flex-wrap items-center gap-3"
      >
        <UiButton
          v-for="(link, index) in links"
          :key="link.id"
          :variant="index === 0 ? 'primary' : 'tertiary'"
          marker
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t(`projects.links.${link.id}`) }}
        </UiButton>
      </div>

      <div
        v-if="related.length"
        class="mt-8"
      >
        <h3 class="text-[0.6875rem] text-on_surface_variant tracking-widest font-mono uppercase">
          {{ tPage('related') }}
        </h3>
        <ul class="mt-2 flex flex-wrap gap-4">
          <li
            v-for="entry in related"
            :key="entry.slug"
          >
            <NuxtLink
              :to="localePath(`/projects/${entry.slug}`)"
              class="text-sm text-primary underline"
            >
              {{ entry.ref }} · {{ entry.title }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div class="mt-10">
        <UiButton
          variant="tertiary"
          marker
          to="/projects"
        >
          {{ t('projects.backToList') }}
        </UiButton>
      </div>
    </article>

    <div
      v-else
      class="max-w-2xl bg-surface_container_high p-6"
    >
      <h2 class="text-xl text-primary font-black tracking-widest uppercase">
        {{ t('common.notFound') }}
      </h2>
      <p class="mb-6 mt-3 text-base text-on_surface leading-relaxed">
        {{ tPage('missing') }}
      </p>
      <UiButton to="/projects">
        {{ t('projects.backToList') }}
      </UiButton>
    </div>
  </section>
</template>

<i18n lang="yaml">
fr:
  seoSuffix: "PROJET // CHATONDEARU"
  missing: "Ce projet n'existe pas ou a été déplacé."
  related: "Projets liés"
  spec:
    title: "Fiche"
    role: "Rôle"
    started: "Depuis"
    status: "État"
    license: "Licence"
en:
  seoSuffix: "PROJECT // CHATONDEARU"
  missing: "This project does not exist or has moved."
  related: "Related projects"
  spec:
    title: "Sheet"
    role: "Role"
    started: "Since"
    status: "Status"
    license: "Licence"
zh:
  seoSuffix: "项目 // CHATONDEARU"
  missing: "该项目不存在或已移动。"
  related: "相关项目"
  spec:
    title: "项目信息"
    role: "角色"
    started: "开始时间"
    status: "状态"
    license: "许可证"
ja:
  seoSuffix: "プロジェクト // CHATONDEARU"
  missing: "このプロジェクトは存在しないか、移動されました。"
  related: "関連プロジェクト"
  spec:
    title: "概要"
    role: "役割"
    started: "開始"
    status: "状態"
    license: "ライセンス"
</i18n>
