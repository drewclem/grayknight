<script setup lang="ts">
defineProps<{
  blok: {
    eyebrow?: string;
    heading?: string;
    text?: string;
    items: any[];
  };
}>();

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    ref="elementRef"
    v-editable="blok"
    class="site-container scroll-reveal pt-16 lg:pt-24"
    :class="{ 'is-visible': isVisible }"
  >
    <UiBlockHeading :eyebrow="blok.eyebrow" :heading="blok.heading" :text="blok.text" />
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <StoryblokComponent v-for="item in blok.items" :key="item._uid" :blok="item" />
    </div>
  </section>
</template>
