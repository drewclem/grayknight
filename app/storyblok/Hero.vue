<script setup lang="ts">
import type { StoryblokLink } from "~/utils/storyblokLink";

defineProps<{
  blok: {
    eyebrow?: string;
    heading: string;
    accentHeading?: string;
    subheading?: string;
    primaryCtaLabel?: string;
    primaryCtaLink?: StoryblokLink;
    secondaryCtaLabel?: string;
    secondaryCtaLink?: StoryblokLink;
    image?: { filename?: string; alt?: string };
  };
}>();
</script>

<template>
  <section v-editable="blok" class="site-container my-12">
    <div class="grid items-stretch lg:grid-cols-2">
      <div class="relative py-16 lg:py-20 lg:pr-12">
        <div
          class="checker-bg absolute -right-4 bottom-0 hidden h-64 w-64 lg:block"
          aria-hidden="true"
        />
        <UiStack space="large" class="relative">
          <UiEyebrow v-if="blok.eyebrow">{{ blok.eyebrow }}</UiEyebrow>
          <UiPageHeading>
            {{ blok.heading }}
            <template v-if="blok.accentHeading" #accent>
              {{ blok.accentHeading }}
            </template>
          </UiPageHeading>
          <UiTypography
            v-if="blok.subheading"
            variant="body-large"
            class="max-w-md text-muted"
          >
            {{ blok.subheading }}
          </UiTypography>
          <div
            v-if="blok.primaryCtaLabel || blok.secondaryCtaLabel"
            class="flex flex-wrap gap-3"
          >
            <UiButton
              v-if="blok.primaryCtaLabel"
              :to="resolveLink(blok.primaryCtaLink)"
            >
              {{ blok.primaryCtaLabel }}
            </UiButton>
            <UiButton
              v-if="blok.secondaryCtaLabel"
              variant="outline"
              :to="resolveLink(blok.secondaryCtaLink)"
            >
              {{ blok.secondaryCtaLabel }}
            </UiButton>
          </div>
        </UiStack>
      </div>

      <div class="relative min-h-72 lg:min-h-[500px]">
        <img
          v-if="blok.image?.filename"
          :src="`${blok.image.filename}/m/1200x0`"
          :alt="blok.image.alt || ''"
          class="absolute inset-0 h-full w-full object-cover rounded-3xl"
        />
        <div
          v-else
          class="absolute inset-0 flex items-center justify-center bg-navy text-white/15"
        >
          <UiChessIcon piece="knight" class="h-48 w-48" />
        </div>
      </div>
    </div>
  </section>
</template>
