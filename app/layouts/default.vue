<script setup lang="ts">
import type { StoryblokLink } from "~/utils/storyblokLink";

const config = useRuntimeConfig();
const { fetchStory } = useStoryblokContent();

interface NavItem {
  _uid: string;
  label: string;
  link?: StoryblokLink;
}

const { story: fetchedGlobal } = await fetchStory("global");
const globalStory = ref(fetchedGlobal);
useLiveStory(globalStory);
const global = computed<Record<string, any>>(() => globalStory.value?.content || {});

const nextTournament = await useNextTournament();

const fallbackNav = [
  { label: "Tournaments", to: "/tournaments" },
  { label: "Resources", to: "/Resources" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "mailto:donny@grayknight.net" },
];

function toNav(items?: NavItem[]) {
  if (!items?.length) return fallbackNav;
  return items.map((item) => ({
    label: item.label,
    to: resolveLink(item.link) || "/",
  }));
}

const headerNav = computed(() => toNav(global.value.headerNav));
const footerNav = computed(() => toNav(global.value.footerNav));

const headerCta = computed(() => ({
  label: global.value.headerCtaLabel || "Register to play",
  to:
    resolveLink(global.value.headerCtaLink) ||
    resolveLink(nextTournament.value?.content.registerLink) ||
    "/tournaments",
}));

const siteName = computed(() => config.public.siteName);
const footerTagline = computed(
  () => global.value.footerTagline || `${siteName.value} · South Georgia Chess`,
);
const footerMotto = computed(
  () => global.value.footerMotto || "Play. Learn. Grow.",
);

const mobileMenuOpen = ref(false);
const route = useRoute();

// Site-wide CTA banner from the global story (Blocks field, max 1).
// Page.vue records the path of any page that opts out or has its own banner.
const globalCta = computed(() => global.value.ctaBanner?.[0]);
const hideGlobalCtaOn = useState<string | null>(
  "hide-global-cta-on",
  () => null,
);
const showGlobalCta = computed(
  () => !!globalCta.value && hideGlobalCtaOn.value !== route.path,
);

watch(
  () => route.path,
  () => {
    mobileMenuOpen.value = false;
  },
);
</script>

<template>
  <div class="relative flex min-h-screen flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2"
    >
      Skip to content
    </a>

    <!-- Announcement bar: next tournament -->
    <div
      v-if="nextTournament"
      class="bg-navy px-6 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.1em] text-white"
    >
      Next tournament · {{ formatLongDate(nextTournament.content.date) }}
      <NuxtLink
        :to="tournamentPath(nextTournament)"
        class="ml-3 normal-case tracking-normal text-gold underline underline-offset-4 hover:text-white"
      >
        Event details
      </NuxtLink>
    </div>

    <header class="animate-fade-down">
      <nav
        class="site-container flex items-center justify-between border-b border-navy/15 py-5"
        aria-label="Main"
      >
        <NuxtLink to="/" :aria-label="`${siteName} home`">
          <UiHeaderLogo />
        </NuxtLink>

        <!-- Desktop nav -->
        <div class="hidden items-center gap-8 lg:flex">
          <NuxtLink
            v-for="item in headerNav"
            :key="item.label"
            :to="item.to"
            class="nav-link text-sm font-semibold"
          >
            {{ item.label }}
          </NuxtLink>
          <UiButton variant="secondary" :to="headerCta.to">
            {{ headerCta.label }}
          </UiButton>
        </div>

        <!-- Mobile menu button -->
        <button
          class="p-2 lg:hidden"
          aria-label="Open menu"
          :aria-expanded="mobileMenuOpen"
          @click="mobileMenuOpen = true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </nav>
    </header>

    <!-- Mobile slideout menu -->
    <Transition name="slideout">
      <div v-if="mobileMenuOpen" class="fixed inset-0 z-50 lg:hidden">
        <div
          class="absolute inset-0 bg-navy/60"
          @click="mobileMenuOpen = false"
        />

        <div class="absolute right-0 top-0 h-full w-72 bg-cream shadow-xl">
          <div class="flex justify-end p-4">
            <button
              class="p-2"
              aria-label="Close menu"
              @click="mobileMenuOpen = false"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <nav class="px-6" aria-label="Mobile">
            <UiStack space="large">
              <UiStack space="none">
                <NuxtLink
                  v-for="item in headerNav"
                  :key="item.label"
                  :to="item.to"
                  class="block border-b border-navy/10 py-3 text-lg font-semibold"
                >
                  {{ item.label }}
                </NuxtLink>
              </UiStack>
              <UiButton variant="secondary" :to="headerCta.to">
                {{ headerCta.label }}
              </UiButton>
            </UiStack>
          </nav>
        </div>
      </div>
    </Transition>

    <main id="main" class="flex-1 animate-fade-up">
      <slot />
      <StoryblokComponent v-if="showGlobalCta" :blok="globalCta" />
    </main>

    <footer class="mt-16 border-t border-navy/15 lg:mt-24">
      <div class="site-container">
        <div
          class="flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:justify-between"
        >
          <NuxtLink to="/" :aria-label="`${siteName} home`">
            <UiHeaderLogo />
          </NuxtLink>
          <nav aria-label="Footer" class="flex flex-wrap gap-x-6 gap-y-3">
            <NuxtLink
              v-for="item in footerNav"
              :key="item.label"
              :to="item.to"
              class="text-sm hover:text-slate hover:underline"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>
        </div>
        <div
          class="flex flex-col gap-2 border-t border-navy/15 py-6 text-sm text-muted sm:flex-row sm:justify-between"
        >
          <span>{{ footerTagline }}</span>
          <span>{{ footerMotto }}</span>
        </div>
      </div>
    </footer>
  </div>
</template>
