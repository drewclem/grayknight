<script setup lang="ts">
import type { StoryblokLink } from "~/utils/storyblokLink";
import type { SectionRow, TournamentStory } from "~/composables/useTournaments";

const props = defineProps<{
  blok: {
    /** Optional reference: fills any field left blank below */
    tournament?: TournamentStory | string | (TournamentStory | string)[];
    /** @deprecated blank tournament now always means the next one */
    useNextTournament?: boolean;
    eyebrow?: string;
    heading?: string;
    text?: string;
    address?: string;
    ctaLabel?: string;
    ctaLink?: StoryblokLink;
    sections?: SectionRow[];
  };
}>();

// Blank tournament field = the next upcoming tournament (same as featured_tournament).
const next = await useNextTournament();

if (import.meta.dev && props.blok.tournament && !pickTournament(props.blok.tournament)) {
  console.warn(
    "[tournament_sections] tournament field came back unresolved; falling back to the next tournament. Check the field is named `tournament`.",
    props.blok.tournament,
  );
}

const source = computed(
  () => pickTournament(props.blok.tournament)?.content || next.value?.content || null,
);

const eyebrow = computed(
  () => props.blok.eyebrow || formatWeekdayDate(source.value?.date),
);
const text = computed(() => props.blok.text || source.value?.checkInText);
const address = computed(() => {
  const lines = props.blok.address || source.value?.address || "";
  const venue = props.blok.address ? "" : source.value?.venueName;
  return [venue, ...lines.split("\n")].map((l) => l?.trim()).filter(Boolean);
});
const sections = computed(() =>
  props.blok.sections?.length ? props.blok.sections : source.value?.sections || [],
);
const ctaHref = computed(
  () => resolveLink(props.blok.ctaLink) || resolveLink(source.value?.registerLink),
);

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    ref="elementRef"
    v-editable="blok"
    class="mt-16 bg-navy py-16 text-white lg:mt-24 lg:py-20"
  >
    <div
      class="site-container scroll-reveal grid gap-12 lg:grid-cols-2 lg:gap-16"
      :class="{ 'is-visible': isVisible }"
    >
      <UiStack space="large">
        <UiStack space="medium">
          <UiEyebrow v-if="eyebrow" tone="light">{{ eyebrow }}</UiEyebrow>
          <UiTypography as="h2" variant="h1" class="max-w-xs">
            {{ blok.heading || "Find your section." }}
          </UiTypography>
          <UiTypography v-if="text" class="max-w-md text-white/85">
            {{ text }}
          </UiTypography>
        </UiStack>
        <address v-if="address.length" class="not-italic leading-relaxed text-white/85">
          <template v-for="(line, i) in address" :key="i">
            {{ line }}<br v-if="i < address.length - 1" />
          </template>
        </address>
        <div v-if="ctaHref">
          <UiButton :to="ctaHref">{{ blok.ctaLabel || "Register to play" }}</UiButton>
        </div>
      </UiStack>

      <ul
        v-if="sections.length"
        class="self-center border-y border-white/25 divide-y divide-white/25"
      >
        <li
          v-for="row in sections"
          :key="row._uid"
          class="flex items-baseline justify-between gap-6 py-4"
        >
          <span class="text-lg">{{ row.name }}</span>
          <span class="text-sm text-white/75">{{ row.grades }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
