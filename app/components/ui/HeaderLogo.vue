<script setup lang="ts">
// Placeholder logo: swap for the real Gray Knight SVG when it arrives.
const config = useRuntimeConfig();
</script>

<template>
  <span class="inline-flex items-center gap-2 text-navy">
    <UiChessIcon piece="knight" class="h-9 w-9" />
    <span
      class="font-sans text-2xl font-extrabold uppercase leading-none tracking-tight"
    >
      {{ config.public.siteName }}
    </span>
  </span>
</template>
