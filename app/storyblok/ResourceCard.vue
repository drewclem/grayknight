<script setup lang="ts">
import type { StoryblokLink } from "~/utils/storyblokLink";

const props = defineProps<{
  blok: {
    image?: { filename: string; alt?: string };
    title: string;
    text?: string;
    linkLabel?: string;
    link?: StoryblokLink;
  };
}>();

const href = computed(() => resolveLink(props.blok.link));
</script>

<template>
  <article v-editable="blok" class="flex flex-col border border-navy/15 bg-white">
    <div class="checker-bg flex aspect-[4/3] items-center justify-center bg-mist p-8">
      <img
        v-if="blok.image?.filename"
        :src="`${blok.image.filename}/m/640x0`"
        :alt="blok.image.alt || ''"
        loading="lazy"
        class="max-h-full max-w-full object-contain shadow-sm"
      />
      <UiChessIcon v-else piece="knight" class="h-24 w-24 text-navy/30" />
    </div>
    <div class="flex flex-1 flex-col p-6 lg:p-8">
      <UiStack space="small" class="flex-1">
        <UiTypography as="h3" variant="h3">{{ blok.title }}</UiTypography>
        <UiTypography v-if="blok.text" class="text-muted">{{ blok.text }}</UiTypography>
      </UiStack>
      <div v-if="href" class="pt-6">
        <UiButton variant="outline" :to="href">
          {{ blok.linkLabel || "Visit site" }}
        </UiButton>
      </div>
    </div>
  </article>
</template>
