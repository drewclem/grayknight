<script setup lang="ts">
definePageMeta({
  hideLayoutImages: true,
});

const route = useRoute();
const { isConfigured, fetchStory } = useStoryblokContent();

if (!isConfigured.value) {
  throw createError({
    statusCode: 503,
    statusMessage: "Storyblok not configured",
  });
}

const { story, error } = await fetchStory(`events/${route.params.slug}`);

if (!story) {
  throw createError({
    statusCode: 404,
    statusMessage: error || "Event not found",
  });
}
</script>

<template>
  <div>
    <NuxtLink
      to="/events"
      class="inline-block pt-8 text-sm uppercase tracking-widest hover:text-accent"
    >
      &larr; All events
    </NuxtLink>
    <StoryblokComponent v-if="story?.content" :blok="story.content" />
  </div>
</template>
