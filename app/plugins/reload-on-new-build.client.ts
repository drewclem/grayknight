import { buildAssetsURL } from "#internal/nuxt/paths";

// A tab can keep running an old build after a deploy (e.g. a cached index.html),
// whose router doesn't know about new pages. When a newer build is live, turn the
// next in-app navigation into a full page load so it lands on the new build.
const CHECK_INTERVAL = 60 * 1000;

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  const router = useRouter();

  let outdated = false;
  let lastCheck = 0;

  async function checkForNewBuild() {
    lastCheck = Date.now();
    try {
      const latest = await $fetch<{ id: string }>(
        `${buildAssetsURL("builds/latest.json")}?${Date.now()}`,
      );
      if (latest?.id && latest.id !== config.app.buildId) {
        outdated = true;
      }
    } catch {
      // Never block navigation on a failed check
    }
  }

  nuxtApp.hooks.hook("app:manifest:update", () => {
    outdated = true;
  });

  router.beforeEach((to, from) => {
    if (outdated && to.fullPath !== from.fullPath) {
      window.location.assign(to.fullPath);
      return false;
    }
  });

  router.afterEach(() => {
    if (!outdated && Date.now() - lastCheck > CHECK_INTERVAL) {
      checkForNewBuild();
    }
  });

  onNuxtReady(checkForNewBuild);
});
