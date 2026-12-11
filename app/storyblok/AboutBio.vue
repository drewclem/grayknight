<script setup lang="ts">
interface Credential {
  _uid: string;
  text: string;
}

const props = defineProps<{
  blok: {
    photo?: { filename?: string; alt?: string };
    eyebrow?: string;
    name: string;
    title?: string;
    rating?: string;
    bio?: any;
    credentials: Credential[];
  };
}>();

const bioHtml = computed(() =>
  props.blok.bio ? renderRichText(props.blok.bio) : "",
);
/** One credential per line in a textarea field */
// const credentials = computed(() =>
//   console
//     .log(props.blok.credentials)(props.blok.credentials || "")
//     .split("\n")
//     .map((c) => c.trim())
//     .filter(Boolean),
// );

const { elementRef, isVisible } = useScrollAnimation();
</script>

<template>
  <section
    ref="elementRef"
    v-editable="blok"
    class="site-container scroll-reveal pt-16 lg:pt-24"
    :class="{ 'is-visible': isVisible }"
  >
    <div class="grid gap-10 lg:grid-cols-5 lg:gap-16">
      <div class="lg:col-span-2">
        <div class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy">
          <img
            v-if="blok.photo?.filename"
            :src="`${blok.photo.filename}/m/800x0`"
            :alt="blok.photo.alt || blok.name"
            class="h-full w-full object-cover rounded-2xl"
          />
          <div
            v-else
            class="flex h-full items-center justify-center text-white/15"
          >
            <UiChessIcon piece="knight" class="h-40 w-40" />
          </div>
        </div>
      </div>

      <UiStack space="large" class="lg:col-span-3">
        <UiStack space="medium">
          <UiEyebrow v-if="blok.eyebrow">{{ blok.eyebrow }}</UiEyebrow>
          <UiTypography as="h2" variant="h1">{{ blok.name }}</UiTypography>
          <div
            v-if="blok.title || blok.rating"
            class="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <UiTypography
              v-if="blok.title"
              as="span"
              variant="label"
              class="text-slate"
            >
              {{ blok.title }}
            </UiTypography>
            <span
              v-if="blok.rating"
              class="border border-gold px-2 py-0.5 text-sm font-semibold"
            >
              {{ blok.rating }}
            </span>
          </div>
        </UiStack>

        <div
          v-if="bioHtml"
          class="prose prose-lg max-w-none"
          v-html="bioHtml"
        />

        <ul
          v-if="blok.credentials.length"
          class="border-y border-navy/15 divide-y divide-navy/15"
        >
          <li
            v-for="item in blok.credentials"
            :key="item._uid"
            class="flex items-center gap-3 py-3"
          >
            <UiChessIcon piece="pawn" class="h-4 w-4 shrink-0 text-gold" />
            <span>{{ item.text }}</span>
          </li>
        </ul>
      </UiStack>
    </div>
  </section>
</template>
