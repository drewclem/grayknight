<script setup lang="ts">
const config = useRuntimeConfig();
const { fetchStories } = useStoryblokContent();

const { stories: events, error } = await fetchStories({
  starts_with: "events/",
  content_type: "event",
  sort_by: "content.date:desc",
  per_page: 100,
});

useSeoMeta({
  title: `Events | ${config.public.siteName}`,
  ogTitle: `Events | ${config.public.siteName}`,
  twitterTitle: `Events | ${config.public.siteName}`,
});
</script>

<template>
  <div class="pt-12 lg:pt-24">
    <UiStack>
      <UiPageHeading>Events</UiPageHeading>

      <ul v-if="events.length" class="divide-y divide-gray-200">
        <li v-for="event in events" :key="event.uuid">
          <NuxtLink :to="`/${event.full_slug}`" class="group block py-6">
            <UiTypography
              variant="h2"
              class="group-hover:text-accent transition-colors"
            >
              {{ event.content.title || event.name }}
            </UiTypography>
            <UiTypography
              v-if="event.content.date"
              variant="label-small"
              class="mt-1 opacity-75"
            >
              {{ formatEventDate(event.content.date) }}
            </UiTypography>
          </NuxtLink>
        </li>
      </ul>

      <UiTypography v-else variant="body-large" class="">
        {{ error || "No events scheduled yet. Check back soon!" }}
      </UiTypography>
    </UiStack>
  </div>
</template>
