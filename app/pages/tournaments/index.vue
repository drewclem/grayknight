<script setup lang="ts">
const config = useRuntimeConfig();
const { fetchTournaments } = useTournaments();

const [{ tournaments: upcoming, error }, { tournaments: past }] = await Promise.all([
  fetchTournaments("upcoming"),
  fetchTournaments("past"),
]);

useSeoMeta({
  title: `Tournaments | ${config.public.siteName}`,
  ogTitle: `Tournaments | ${config.public.siteName}`,
  twitterTitle: `Tournaments | ${config.public.siteName}`,
});

function venue(t: (typeof upcoming)[number]) {
  const c = t.content;
  return [c.venueName, c.address?.split("\n").pop()?.trim(), c.timeControl]
    .filter(Boolean)
    .join(" · ");
}
</script>

<template>
  <div>
    <section class="site-container relative pt-16 lg:pt-24">
      <div
        class="checker-bg absolute right-6 top-8 hidden h-48 w-64 lg:right-16 lg:block"
        aria-hidden="true"
      />
      <UiStack space="medium" class="relative max-w-2xl">
        <UiEyebrow>Over the board</UiEyebrow>
        <UiPageHeading>
          Tournaments
          <template #accent>in coastal Georgia.</template>
        </UiPageHeading>
      </UiStack>
    </section>

    <section class="site-container pt-12">
      <UiStack space="large">
        <UiTypography as="h2" variant="h3">Upcoming</UiTypography>
        <ul v-if="upcoming.length" class="border-y border-navy/15 divide-y divide-navy/15">
          <li v-for="t in upcoming" :key="t.uuid">
            <NuxtLink
              :to="tournamentPath(t)"
              class="group flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-10"
            >
              <div v-if="dateParts(t.content.date)" class="flex w-32 shrink-0 items-center gap-3">
                <span class="font-serif text-5xl leading-none">
                  {{ dateParts(t.content.date)!.day }}
                </span>
                <span class="text-xs font-semibold uppercase leading-relaxed tracking-[0.15em]">
                  {{ dateParts(t.content.date)!.month }}<br />{{ dateParts(t.content.date)!.year }}
                </span>
              </div>
              <UiStack space="xsmall" class="flex-1">
                <UiTypography as="h3" variant="h4" class="group-hover:underline">
                  {{ t.content.name || t.name }}
                </UiTypography>
                <UiTypography variant="body-small" class="text-muted">{{ venue(t) }}</UiTypography>
              </UiStack>
              <span class="text-sm font-semibold underline underline-offset-4">Details</span>
            </NuxtLink>
          </li>
        </ul>
        <UiTypography v-else class="text-muted">
          {{ error || "No tournaments on the calendar right now. Check back soon!" }}
        </UiTypography>
      </UiStack>
    </section>

    <section v-if="past.length" class="site-container pt-16">
      <UiStack space="large">
        <UiTypography as="h2" variant="h3">Past tournaments</UiTypography>
        <ul class="border-y border-navy/15 divide-y divide-navy/15">
          <li v-for="t in past" :key="t.uuid">
            <NuxtLink
              :to="tournamentPath(t)"
              class="flex flex-col gap-1 py-4 hover:underline sm:flex-row sm:justify-between"
            >
              <span>{{ t.content.name || t.name }}</span>
              <span class="text-sm text-muted">{{ formatLongDate(t.content.date) }}</span>
            </NuxtLink>
          </li>
        </ul>
      </UiStack>
    </section>
  </div>
</template>
