<script setup lang="ts">
withDefaults(defineProps<{ tone?: "dark" | "light" }>(), { tone: "dark" });
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="h-px w-6 bg-gold" aria-hidden="true" />
    <UiTypography
      as="span"
      variant="label-small"
      :class="tone === 'light' ? 'text-gold' : 'text-slate'"
    >
      <slot />
    </UiTypography>
  </div>
</template>
