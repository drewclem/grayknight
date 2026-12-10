<script setup lang="ts">
defineProps<{
  blok: {
    features: any[];
  };
}>();

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    ref="elementRef"
    v-editable="blok"
    class="site-container scroll-reveal pt-12"
    :class="{ 'is-visible': isVisible }"
  >
    <div
      class="grid border-y border-navy/15 divide-y divide-navy/15 md:grid-cols-3 md:divide-x md:divide-y-0"
    >
      <StoryblokComponent
        v-for="feature in blok.features"
        :key="feature._uid"
        :blok="feature"
      />
    </div>
  </section>
</template>
