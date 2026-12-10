<script setup lang="ts">
defineProps<{
  blok: {
    eyebrow?: string;
    heading: string;
    text?: string;
  };
}>();

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    ref="elementRef"
    v-editable="blok"
    class="site-container scroll-reveal relative pt-16 lg:pt-24"
    :class="{ 'is-visible': isVisible }"
  >
    <div
      class="checker-bg absolute right-6 top-4 hidden h-48 w-64 lg:right-16 lg:block"
      aria-hidden="true"
    />
    <div class="relative grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
      <UiStack space="medium">
        <UiEyebrow v-if="blok.eyebrow">{{ blok.eyebrow }}</UiEyebrow>
        <UiTypography as="h2" variant="h1" class="max-w-lg">
          {{ blok.heading }}
        </UiTypography>
      </UiStack>
      <UiTypography v-if="blok.text" variant="body-large" class="text-muted lg:pb-2">
        {{ blok.text }}
      </UiTypography>
    </div>
  </section>
</template>
