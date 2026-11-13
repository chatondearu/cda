<script setup lang="ts">
interface Props {
  /** Capsule status label from prototype (e.g. UNFINISHED, NOMINAL) */
  label: string
  variant: 'error' | 'secondary' | 'neutral'
  /** `md` is the smallest size for a chip that carries information (DESIGN.md § 3). */
  size?: 'sm' | 'md'
}

withDefaults(defineProps<Props>(), {
  size: 'sm',
})

const variantClasses: Record<Props['variant'], string> = {
  error: 'bg-error_container text-on_error_container',
  secondary: 'bg-secondary_container text-on_secondary_container',
  neutral: 'bg-surface_container_lowest text-on_surface_variant',
}
</script>

<template>
  <span
    class="px-2 py-0.5 font-bold uppercase tracking-wide"
    :class="[variantClasses[variant], size === 'md' ? 'text-[0.6875rem]' : 'text-[8px]']"
  >
    {{ label }}
  </span>
</template>
