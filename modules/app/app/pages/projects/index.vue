<script setup lang="ts">
const { t } = useI18n()
const { t: tPage } = useI18n({ useScope: 'local' })
const { data: projects } = await useProjectsList()

usePageSeo({
  title: () => tPage('seoTitle'),
  description: () => tPage('seoDescription'),
})
</script>

<template>
  <section class="px-4 py-12 md:px-14">
    <UiSectionHeader
      readable
      code="REF-02"
      :title="t('projects.title')"
    />
    <p class="mb-8 max-w-2xl text-base text-on_surface_variant leading-relaxed">
      {{ tPage('intro') }}
    </p>
    <AppProjectsModule :projects="projects" />
  </section>
</template>

<i18n lang="yaml">
fr:
  seoTitle: "PROJETS // CHATONDEARU"
  seoDescription: "Les projets en cours de ChatonDeAru : à quoi ils servent, comment ils sont construits, où ils en sont."
  intro: "Les projets en cours. Chacun a sa fiche : le problème, ce que ça fait, où ça en est."
en:
  seoTitle: "PROJECTS // CHATONDEARU"
  seoDescription: "ChatonDeAru's current projects: what they are for, how they are built, where they stand."
  intro: "The current projects. Each has its own sheet: the problem, what it does, where it stands."
zh:
  seoTitle: "项目 // CHATONDEARU"
  seoDescription: "ChatonDeAru 正在进行的项目：用途、构建方式和当前进展。"
  intro: "正在进行的项目。每个项目都有一页介绍：要解决的问题、功能和当前进展。"
ja:
  seoTitle: "プロジェクト // CHATONDEARU"
  seoDescription: "ChatonDeAru が進めているプロジェクト：目的、作り方、現在の状況。"
  intro: "進行中のプロジェクトです。それぞれのページで、課題、できること、現在の状況を紹介します。"
</i18n>
