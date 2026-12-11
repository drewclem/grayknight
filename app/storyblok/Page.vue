<script setup lang="ts">
const props = defineProps<{
  blok: {
    body: any[];
    hideGlobalCta?: boolean;
    seoTitle?: string;
    seoDescription?: string;
    ogImage?: {
      filename: string;
      alt?: string;
    };
  };
}>();

const config = useRuntimeConfig();
const route = useRoute();

// Skip the global CTA banner (rendered by the layout) when this page opts out
// or already ends with its own cta_banner block. Keyed by path so a stale
// value from a previous page can never hide the banner somewhere else.
const hideGlobalCtaOn = useState<string | null>("hide-global-cta-on", () => null);
watchEffect(() => {
  const hide =
    props.blok.hideGlobalCta ||
    props.blok.body?.some((b) => b.component === "cta_banner");
  if (hide) hideGlobalCtaOn.value = route.path;
  else if (hideGlobalCtaOn.value === route.path) hideGlobalCtaOn.value = null;
});

useSeoMeta({
  title: () => props.blok.seoTitle || config.public.siteName,
  ogTitle: () => props.blok.seoTitle || config.public.siteName,
  description: () => props.blok.seoDescription || config.public.siteDescription,
  ogDescription: () =>
    props.blok.seoDescription || config.public.siteDescription,
  ogImage: () => props.blok.ogImage?.filename || config.public.siteImage,
  twitterTitle: () => props.blok.seoTitle || config.public.siteName,
  twitterDescription: () =>
    props.blok.seoDescription || config.public.siteDescription,
  twitterImage: () => props.blok.ogImage?.filename || config.public.siteImage,
});
</script>

<template>
  <div v-editable="blok">
    <!-- Each section block owns its container and vertical spacing -->
    <StoryblokComponent
      v-for="nestedBlok in blok.body"
      :key="nestedBlok._uid"
      :blok="nestedBlok"
    />
  </div>
</template>
