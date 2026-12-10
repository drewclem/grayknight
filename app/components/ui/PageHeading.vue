<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: "h1" | "h2";
    variant?: "billboard" | "h1";
  }>(),
  { as: "h1", variant: "billboard" },
);
</script>

<template>
  <UiTypography :as="as" :variant="variant">
    <slot />
    <template v-if="$slots.accent">
      <br />
      <em class="text-slate"><slot name="accent" /></em>
    </template>
  </UiTypography>
</template>
