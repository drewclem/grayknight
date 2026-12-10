<script setup lang="ts">
const { isConfigured, fetchStoryWithFallbacks } = useStoryblokContent();

const { story, error } = await fetchStoryWithFallbacks(["home", ""]);
</script>

<template>
  <StoryblokComponent v-if="story?.content" :blok="story.content" />
  <section v-else class="site-container py-24 lg:py-32">
    <UiStack space="medium" class="max-w-xl">
      <UiEyebrow>Setup</UiEyebrow>
      <UiTypography as="h1" variant="h1">Welcome to Gray Knight</UiTypography>
      <UiTypography class="text-muted">
        <template v-if="!isConfigured">
          Add your Storyblok access token to
          <code class="bg-mist px-2 py-1">.env</code> to get started.
        </template>
        <template v-else-if="error">{{ error }}</template>
        <template v-else>
          Create a "home" story in Storyblok to see your content here.
        </template>
      </UiTypography>
    </UiStack>
  </section>
</template>
