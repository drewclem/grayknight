<script setup lang="ts">
import type { StoryblokLink } from "~/utils/storyblokLink";

const props = defineProps<{
  blok: {
    cover?: { filename: string; alt?: string };
    title: string;
    subtitle?: string;
    linkLabel?: string;
    /** Usually the Amazon listing */
    link?: StoryblokLink;
  };
}>();

const href = computed(() => resolveLink(props.blok.link));
</script>

<template>
  <article v-editable="blok" class="flex flex-col">
    <component
      :is="href ? 'a' : 'div'"
      :href="href || undefined"
      :target="href ? '_blank' : undefined"
      :rel="href ? 'noopener' : undefined"
      class="group block"
      tabindex="-1"
      aria-hidden="true"
    >
      <img
        v-if="blok.cover?.filename"
        :src="`${blok.cover.filename}/m/480x0`"
        alt=""
        loading="lazy"
        class="aspect-[2/3] w-full border border-navy/10 bg-white object-cover shadow-md transition-transform duration-300 group-hover:-translate-y-1"
      />
      <div
        v-else
        class="flex aspect-[2/3] w-full items-center justify-center bg-navy p-4 text-center font-serif text-lg text-white"
      >
        {{ blok.title }}
      </div>
    </component>
    <UiStack space="xsmall" class="flex-1 pt-5">
      <UiTypography as="h3" variant="h5">{{ blok.title }}</UiTypography>
      <UiTypography
        v-if="blok.subtitle"
        variant="body-small"
        class="text-muted"
      >
        {{ blok.subtitle }}
      </UiTypography>
    </UiStack>
    <div v-if="href" class="pt-4">
      <UiButton variant="link" :to="href">{{
        blok.linkLabel || "View on Amazon"
      }}</UiButton>
    </div>
  </article>
</template>
