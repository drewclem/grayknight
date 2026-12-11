<script setup lang="ts">
defineProps<{
  blok: {
    eyebrow?: string;
    heading?: string;
    text?: string;
    books: any[];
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
    <div class="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
      <StoryblokComponent v-for="book in blok.books" :key="book._uid" :blok="book" />
    </div>
  </section>
</template>
