<script setup lang="ts">
const route = useRoute();
const { isConfigured, fetchStory } = useStoryblokContent();

if (!isConfigured.value) {
  throw createError({
    statusCode: 503,
    statusMessage: "Storyblok not configured",
  });
}

const { story: fetched, error } = await fetchStory(`tournaments/${route.params.slug}`);

if (!fetched) {
  throw createError({
    statusCode: 404,
    statusMessage: error || "Tournament not found",
  });
}

const story = ref(fetched);
useLiveStory(story);
</script>

<template>
  <div>
    <div class="site-container pt-8">
      <NuxtLink
        to="/tournaments"
        class="text-xs font-semibold uppercase tracking-[0.15em] text-slate hover:text-navy"
      >
        &larr; All tournaments
      </NuxtLink>
    </div>
    <StoryblokComponent v-if="story?.content" :blok="story.content" />
  </div>
</template>
