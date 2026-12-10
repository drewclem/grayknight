<script setup lang="ts">
const props = defineProps<{
  blok: {
    content: any;
  };
}>();

const renderedContent = computed(() =>
  props.blok.content ? renderRichText(props.blok.content) : "",
);

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    ref="elementRef"
    v-editable="blok"
    class="site-container scroll-reveal pt-12"
    :class="{ 'is-visible': isVisible }"
  >
    <div class="prose prose-lg max-w-3xl" v-html="renderedContent" />
  </section>
</template>
