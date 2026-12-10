<script setup lang="ts">
defineProps<{
  blok: {
    eyebrow?: string;
    title: string;
    titleAccentText?: string;
    subheading?: string;
  };
}>();
</script>

<template>
  <section v-editable="blok" class="site-container relative pt-16 lg:pt-24">
    <div
      class="checker-bg absolute right-6 top-8 hidden h-48 w-64 lg:right-16 lg:block"
      aria-hidden="true"
    />
    <UiStack space="medium" class="relative max-w-3xl">
      <UiEyebrow v-if="blok.eyebrow">{{ blok.eyebrow }}</UiEyebrow>
      <UiPageHeading>
        {{ blok.title }}
        <template v-if="blok.titleAccentText" #accent>
          {{ blok.titleAccentText }}
        </template>
      </UiPageHeading>
      <UiTypography v-if="blok.subheading" variant="body-large" class="max-w-xl text-muted">
        {{ blok.subheading }}
      </UiTypography>
    </UiStack>
  </section>
</template>
