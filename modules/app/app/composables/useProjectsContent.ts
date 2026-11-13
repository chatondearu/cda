/** Entries exist in `fr` and `en` only; the other languages show the English one. */
export function useProjectsLocale() {
  const { locale } = useI18n()
  return computed(() => locale.value === 'fr' ? 'fr' : 'en')
}

/** Every project of the current content locale, teasers included, in display order. */
export function useProjectsList() {
  const contentLocale = useProjectsLocale()
  return useAsyncData(
    () => `content-projects-list-${contentLocale.value}`,
    () =>
      queryCollection('projects')
        .where('locale', '=', contentLocale.value)
        .order('order', 'ASC')
        .all(),
    { default: () => [], watch: [contentLocale] },
  )
}
