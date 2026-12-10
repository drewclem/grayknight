<script setup lang="ts">
import type { StoryblokLink } from "~/utils/storyblokLink";

defineProps<{
  blok: {
    icon?: string;
    title: string;
    text?: string;
    linkLabel?: string;
    link?: StoryblokLink;
  };
}>();
</script>

<template>
  <div
    v-editable="blok"
    class="flex flex-col py-8 md:px-8 md:first:pl-0 md:last:pr-0"
  >
    <UiStack space="medium" class="flex-1">
      <UiChessIcon v-if="blok.icon" :piece="blok.icon" class="h-9 w-9" />
      <UiTypography as="h3" variant="h3">{{ blok.title }}</UiTypography>
      <UiTypography v-if="blok.text" class="text-muted">{{ blok.text }}</UiTypography>
    </UiStack>
    <div v-if="blok.linkLabel" class="pt-8">
      <UiButton variant="link" :to="resolveLink(blok.link)">
        {{ blok.linkLabel }}
      </UiButton>
    </div>
  </div>
</template>
