<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineOptions({ inheritAttrs: false })

interface Props {
  variant?: 'primary' | 'secondary' | 'tertiary'
  to?: string
  href?: string
  /** Native button type; ignored in link mode. Defaults to `button` so it never submits a form by accident. */
  type?: 'button' | 'submit' | 'reset'
  /** Tertiary only: `>>` prefix, and hover inverts so the label stays readable in both themes. */
  marker?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  to: undefined,
  href: undefined,
  type: 'button',
})

const attrs = useAttrs()
const localePath = useLocalePath()

const nuxtLinkAttrKeys = new Set([
  'to',
  'href',
  'external',
  'target',
  'rel',
  'replace',
  'noRel',
  'prefetch',
  'noPrefetch',
  'prefetchedClass',
  'activeClass',
  'exactActiveClass',
  'ariaCurrentValue',
])

const isLink = computed(() => {
  if (props.to || props.href)
    return true

  return Object.keys(attrs).some(key => nuxtLinkAttrKeys.has(key))
})

const localizedTo = computed((): RouteLocationRaw | undefined => {
  const rawTo = props.to ?? attrs.to
  if (rawTo == null)
    return undefined
  if (typeof rawTo === 'string') {
    if (!rawTo.startsWith('/'))
      return rawTo
    return localePath(rawTo)
  }
  return rawTo as RouteLocationRaw
})

const linkHref = computed(() => {
  const value = props.href ?? attrs.href
  return typeof value === 'string' ? value : undefined
})

const classes: Record<string, string> = {
  primary:
    'border-2 border-primary bg-primary px-8 py-3 font-bold uppercase tracking-widest text-on_primary transition-none hover:bg-background hover:text-primary',
  secondary:
    'border-2 border-primary bg-transparent px-8 py-3 font-bold uppercase tracking-widest text-primary transition-none hover:bg-primary hover:text-on_primary',
  tertiary:
    'bg-transparent px-2 py-2 text-[11px] font-bold uppercase tracking-widest text-primary transition-none hover:text-primary_fixed_dim',
}

const markerClass
  = 'bg-transparent px-2 py-2 text-[11px] font-bold uppercase tracking-widest text-primary transition-none hover:bg-primary hover:text-on_primary'

const hasMarker = computed(() => props.marker && props.variant === 'tertiary')

const mergedClass = computed(() => [hasMarker.value ? markerClass : classes[props.variant], attrs.class].filter(Boolean))

const passthroughAttrs = computed(() => {
  const { class: _drop, ...rest } = attrs as Record<string, unknown>
  return rest
})
</script>

<template>
  <NuxtLink
    v-if="isLink"
    v-bind="passthroughAttrs"
    :to="localizedTo"
    :href="linkHref"
    :class="mergedClass"
  >
    <span v-if="hasMarker" aria-hidden="true">&gt;&gt; </span>
    <slot />
  </NuxtLink>
  <button
    v-else
    v-bind="passthroughAttrs"
    :type="props.type"
    :class="mergedClass"
  >
    <span v-if="hasMarker" aria-hidden="true">&gt;&gt; </span>
    <slot />
  </button>
</template>
