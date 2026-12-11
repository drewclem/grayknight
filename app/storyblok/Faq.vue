<script setup lang="ts">
import type { StoryblokLink } from "~/utils/storyblokLink";

const props = defineProps<{
  blok: {
    eyebrow?: string;
    heading?: string;
    text?: string;
    linkLabel?: string;
    link?: StoryblokLink;
    items?: Array<{ _uid: string; question: string; answer?: any }>;
  };
}>();

const items = computed(() =>
  (props.blok.items || []).map((item) => ({
    value: item._uid,
    title: item.question,
    html: item.answer ? renderRichText(item.answer) : "",
  })),
);

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    ref="elementRef"
    v-editable="blok"
    class="site-container scroll-reveal pt-16 lg:pt-24"
    :class="{ 'is-visible': isVisible }"
  >
    <div class="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div class="relative">
        <div
          class="checker-bg absolute top-40 left-0 hidden h-40 w-48 lg:block"
          aria-hidden="true"
        />
        <UiStack space="medium" class="relative">
          <UiEyebrow v-if="blok.eyebrow">{{ blok.eyebrow }}</UiEyebrow>
          <UiTypography v-if="blok.heading" as="h2" variant="h1">
            {{ blok.heading }}
          </UiTypography>
          <UiTypography v-if="blok.text" class="text-muted">{{
            blok.text
          }}</UiTypography>
          <div v-if="blok.linkLabel">
            <UiButton variant="link" :to="resolveLink(blok.link)">
              {{ blok.linkLabel }}
            </UiButton>
          </div>
        </UiStack>
      </div>
      <UiAccordion :items="items" type="multiple">
        <template #content="{ item }">
          <div class="prose max-w-none" v-html="item.html" />
        </template>
      </UiAccordion>
    </div>
  </section>
</template>
