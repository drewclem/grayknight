<script setup lang="ts">
import type { TournamentContent } from "~/composables/useTournaments";

const props = defineProps<{ blok: TournamentContent }>();

const config = useRuntimeConfig();

const title = computed(() => props.blok.name || "Tournament");
const descriptionHtml = computed(() =>
  props.blok.description ? renderRichText(props.blok.description) : "",
);
const registerHref = computed(() => resolveLink(props.blok.registerLink));
const meta = computed(() =>
  [formatEventDate(props.blok.date), props.blok.timeControl].filter(Boolean).join(" · "),
);

useSeoMeta({
  title: () => `${title.value} | ${config.public.siteName}`,
  ogTitle: () => `${title.value} | ${config.public.siteName}`,
  twitterTitle: () => `${title.value} | ${config.public.siteName}`,
});
</script>

<template>
  <article v-editable="blok">
    <section class="site-container pt-12 lg:pt-16">
      <UiStack space="large" class="max-w-3xl">
        <UiStack space="medium">
          <UiEyebrow>Tournament</UiEyebrow>
          <UiPageHeading>{{ title }}</UiPageHeading>
          <UiTypography v-if="meta" variant="body-large" class="text-muted">
            <time :datetime="blok.date?.replace(' ', 'T')">{{ meta }}</time>
          </UiTypography>
        </UiStack>
        <div v-if="registerHref">
          <UiButton :to="registerHref">Register now</UiButton>
        </div>
        <div v-if="descriptionHtml" class="prose prose-lg" v-html="descriptionHtml" />
      </UiStack>
    </section>

    <TournamentSections
      :blok="{
        _uid: `${blok._uid}-sections`,
        component: 'tournament_sections',
        tournament: { uuid: '', name: '', slug: '', full_slug: '', content: blok },
      }"
    />
  </article>
</template>
