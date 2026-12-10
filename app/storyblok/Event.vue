<script setup lang="ts">
const props = defineProps<{
  blok: {
    title: string;
    date?: string;
    registrationLink?: {
      url?: string;
      cached_url?: string;
    };
    description?: any;
    flyer?: {
      filename?: string;
      alt?: string;
    };
  };
}>();

const config = useRuntimeConfig();

const formattedDate = computed(() => formatEventDate(props.blok.date));

const registrationUrl = computed(
  () =>
    props.blok.registrationLink?.url ||
    props.blok.registrationLink?.cached_url ||
    "",
);

useSeoMeta({
  title: () => `${props.blok.title} | ${config.public.siteName}`,
  ogTitle: () => `${props.blok.title} | ${config.public.siteName}`,
  twitterTitle: () => `${props.blok.title} | ${config.public.siteName}`,
});
</script>

<template>
  <article v-editable="blok" class="lg:flex gap-12 items-start">
    <div
      class="pt-6 lg:pt-12"
      :class="blok.flyer?.filename ? 'lg:w-3/5' : 'max-w-3xl'"
    >
      <UiStack>
        <UiPageHeading>{{ blok.title }}</UiPageHeading>

        <UiTypography v-if="formattedDate" variant="label-large">
          <time :datetime="blok.date?.replace(' ', 'T')">{{
            formattedDate
          }}</time>
        </UiTypography>

        <Richtext
          v-if="blok.description"
          :blok="{ content: blok.description }"
        />

        <div v-if="registrationUrl">
          <UiButton :href="registrationUrl" target="_blank" rel="noopener">
            Register
          </UiButton>
        </div>
      </UiStack>
    </div>

    <div
      v-if="blok.flyer?.filename"
      class="relative z-10 mt-12 lg:w-2/5 animate-fade-up border bg-white"
    >
      <img
        :src="blok.flyer.filename"
        :alt="blok.flyer.alt || `${blok.title} flyer`"
        class="w-full h-auto shadow-lg"
      />
    </div>
  </article>
</template>
