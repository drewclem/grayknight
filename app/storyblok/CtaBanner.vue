<script setup lang="ts">
import type { StoryblokLink } from "~/utils/storyblokLink";

defineProps<{
  blok: {
    heading: string;
    text?: string;
    buttonLabel?: string;
    buttonLink?: StoryblokLink;
    variant?: "mist" | "navy";
  };
}>();

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    ref="elementRef"
    v-editable="blok"
    class="site-container scroll-reveal pt-16 lg:pt-20"
    :class="{ 'is-visible': isVisible }"
  >
    <div
      class="flex flex-col gap-6 border p-6 sm:flex-row sm:items-center sm:justify-between lg:px-8 lg:py-8"
      :class="
        blok.variant === 'navy'
          ? 'border-navy bg-navy text-white'
          : 'border-navy/15 bg-mist'
      "
    >
      <UiStack space="xsmall">
        <UiTypography as="h2" variant="h3">{{ blok.heading }}</UiTypography>
        <UiTypography
          v-if="blok.text"
          :class="blok.variant === 'navy' ? 'text-white/80' : 'text-muted'"
        >
          {{ blok.text }}
        </UiTypography>
      </UiStack>
      <div v-if="blok.buttonLabel" class="shrink-0">
        <UiButton
          :variant="blok.variant === 'navy' ? 'primary' : 'outline'"
          :to="resolveLink(blok.buttonLink)"
        >
          {{ blok.buttonLabel }}
        </UiButton>
      </div>
    </div>
  </section>
</template>
