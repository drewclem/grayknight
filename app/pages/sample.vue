<script setup lang="ts">
// Dev-only preview of every block with sample content (no Storyblok needed).
import { sampleAbout, sampleHome, sampleResources, sampleTournament } from "~/fixtures/sampleContent";

if (!import.meta.dev) {
  throw createError({ statusCode: 404, statusMessage: "Page not found" });
}

// Feed the announcement bar the sample tournament
useState("next-tournament").value = sampleTournament;
</script>

<template>
  <div>
    <StoryblokComponent :blok="sampleHome" />
    <StoryblokComponent :blok="sampleAbout" />
    <StoryblokComponent :blok="sampleResources" />
    <StoryblokComponent :blok="sampleTournament.content" />
  </div>
</template>
