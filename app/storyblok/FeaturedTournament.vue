<script setup lang="ts">
import type { TournamentStory } from "~/composables/useTournaments";

const props = defineProps<{
  blok: {
    /** Resolved story reference; empty means "use the next upcoming tournament" */
    tournament?: TournamentStory | string;
    eyebrow?: string;
    buttonLabel?: string;
  };
}>();

const next = await useNextTournament();

const tournament = computed<TournamentStory | null>(() => {
  const picked = props.blok.tournament;
  if (picked && typeof picked === "object") return picked;
  return next.value || null;
});

const parts = computed(() => dateParts(tournament.value?.content.date));
const details = computed(() => {
  const c = tournament.value?.content;
  if (!c) return "";
  const place = c.address?.split("\n").pop()?.trim();
  return [c.venueName, place, c.timeControl].filter(Boolean).join(" · ");
});
const registerHref = computed(
  () =>
    resolveLink(tournament.value?.content.registerLink) ||
    tournamentPath(tournament.value),
);

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    v-if="tournament"
    ref="elementRef"
    v-editable="blok"
    class="site-container scroll-reveal mt-6"
    :class="{ 'is-visible': isVisible }"
  >
    <div
      class="flex flex-col gap-6 border border-navy/15 border-l-4 border-l-gold bg-mist p-6 sm:flex-row sm:items-center lg:gap-10 lg:px-8"
    >
      <div
        v-if="parts"
        class="flex items-center gap-4 sm:border-r sm:border-navy/20 sm:pr-10"
      >
        <span class="font-serif text-5xl leading-none lg:text-6xl">{{ parts.day }}</span>
        <span class="text-xs font-semibold uppercase leading-relaxed tracking-[0.15em]">
          {{ parts.month }}<br />{{ parts.year }}
        </span>
      </div>

      <UiStack space="xsmall" class="flex-1">
        <UiTypography as="span" variant="label-small" class="text-slate">
          {{ blok.eyebrow || "Upcoming tournament" }}
        </UiTypography>
        <NuxtLink :to="tournamentPath(tournament)" class="hover:underline">
          <UiTypography as="h2" variant="h4">
            {{ tournament.content.name || tournament.name }}
          </UiTypography>
        </NuxtLink>
        <UiTypography v-if="details" variant="body-small" class="text-muted">
          {{ details }}
        </UiTypography>
      </UiStack>

      <div>
        <UiButton :to="registerHref">{{ blok.buttonLabel || "Register now" }}</UiButton>
      </div>
    </div>
  </section>
</template>
