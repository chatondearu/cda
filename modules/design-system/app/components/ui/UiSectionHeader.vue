<script setup lang="ts">
interface Props {
  title: string
  code?: string
  /** Legible reference code and no divider line. */
  readable?: boolean
}

withDefaults(defineProps<Props>(), {
  code: '',
})
</script>

<template>
  <header
    class="flex items-end justify-between gap-6"
    :class="readable ? 'mb-6' : 'mb-12 border-b border-primary/30 pb-4'"
  >
    <div>
      <span
        v-if="code"
        class="mb-1 block font-mono"
        :class="readable ? 'text-[0.6875rem] text-on_surface_variant' : 'text-[10px] text-primary/40'"
      >{{ code }}</span>
      <h2 class="font-sans text-2xl font-black uppercase tracking-widest text-primary">
        {{ title }}
      </h2>
    </div>
    <slot name="right" />
  </header>
</template>
