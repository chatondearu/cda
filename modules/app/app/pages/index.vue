<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const streamerItems = useStreamerTimeline()
const { data: archiveRows } = await useArchiveList()
const { data: projects } = await useProjectsList()
const requestUrl = useRequestURL()
const config = useRuntimeConfig()
const requestHost = requestUrl.host.split(':')[0]?.trim().toLowerCase() ?? ''
const meHost = String(config.public.meHost ?? '').trim().toLowerCase()
const isMeSubdomain = meHost.length > 0 && requestHost === meHost

function sortByGithubPinnedPriority(a: { github_pinned?: boolean, order: number }, b: { github_pinned?: boolean, order: number }): number {
  return Number(b.github_pinned ?? false) - Number(a.github_pinned ?? false) || a.order - b.order
}

const featuredArchiveItems = computed(() =>
  (archiveRows.value ?? [])
    .filter(row => row.tier === 'featured')
    .toSorted(sortByGithubPinnedPriority)
    .map(mapArchiveDocumentToItem),
)

if (isMeSubdomain) {
  useSeoMeta({
    title: () => t('home.meSeoTitle'),
    description: () => t('home.meSeoDescription'),
    robots: 'noindex, nofollow',
  })

  useHead({
    meta: [
      { name: 'robots', content: 'noindex, nofollow' },
    ],
    link: [
      {
        rel: 'canonical',
        href: `https://${meHost}/`,
      },
    ],
  })
}
else {
  usePageSeo({
    title: () => t('home.seoTitle'),
    description: () => t('home.seoDescription'),
  })
}
</script>

<template>
  <div>
    <UiMeAccessGate v-if="isMeSubdomain" />
    <template v-else>
      <UiHeroCommand>
        <template #title>
          {{ t('home.heroTitleLine1') }}<br>
          <span class="bg-primary px-2 text-background">[ CHATONDEARU ]</span><br>
          {{ t('home.heroTitleLine3') }}
        </template>

        <template #description>
          {{ t('home.heroDescription') }}
        </template>

        <template #actions>
          <UiButton :to="localePath('/projects')">
            {{ t('home.ctaPrimary') }}
          </UiButton>
          <UiButton variant="secondary" :to="localePath('/contact')">
            {{ t('home.ctaSecondary') }}
          </UiButton>
        </template>
      </UiHeroCommand>
      <section class="px-4 py-12 md:px-14">
        <UiSectionHeader
          readable
          code="REF-02"
          :title="t('projects.title')"
        />
        <AppProjectsModule :projects="projects" />
        <div class="mt-4 flex justify-end">
          <UiButton
            variant="tertiary"
            marker
            to="/projects"
          >
            {{ t('projects.backToList') }}
          </UiButton>
        </div>
      </section>
      <UiTimeline :items="[...streamerItems]" />
      <section class="p-8 md:p-16">
        <UiArchiveRepositoryHeader />
        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <UiArchiveCard
            v-for="item in featuredArchiveItems.slice(0, 3)"
            :key="item.slug"
            :item="item"
          />
        </div>
      </section>
      <UiCassetteDeck />
    </template>
  </div>
</template>
