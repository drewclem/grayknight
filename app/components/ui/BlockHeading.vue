<script setup lang="ts">
// Optional eyebrow / heading / intro shared by list-style blocks.
defineProps<{ eyebrow?: string; heading?: string; text?: string }>();
</script>

<template>
  <UiStack v-if="eyebrow || heading || text" space="medium" class="mb-10 max-w-2xl">
    <UiEyebrow v-if="eyebrow">{{ eyebrow }}</UiEyebrow>
    <UiTypography v-if="heading" as="h2" variant="h2">{{ heading }}</UiTypography>
    <UiTypography v-if="text" variant="body-large" class="text-muted">{{ text }}</UiTypography>
  </UiStack>
</template>
