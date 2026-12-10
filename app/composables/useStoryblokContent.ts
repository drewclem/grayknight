// Reference fields that should come back as full stories instead of UUIDs
export const RESOLVE_RELATIONS = [
  "featured_tournament.tournament",
  "tournament_sections.tournament",
].join(",");

export function useStoryblokContent() {
  const config = useRuntimeConfig();

  const isConfigured = computed(
    () => !!config.public.storyblok?.accessToken
  );

  const version = computed(
    () => (config.public.storyblokVersion as "draft" | "published") || "draft"
  );

  async function fetchStory(slug: string, params: Record<string, any> = {}) {
    if (!isConfigured.value) {
      return { story: null, error: "Storyblok not configured" };
    }

    try {
      const storyblokApi = useStoryblokApi();
      const { data } = await storyblokApi.get(`cdn/stories/${slug}`, {
        version: version.value,
        resolve_relations: RESOLVE_RELATIONS,
        ...params,
      });
      return { story: data?.story || null, error: null };
    } catch (e: any) {
      const status = e?.response?.status;
      let error = "Failed to fetch from Storyblok";

      if (status === 401) {
        error = "Unauthorized - check your access token";
      } else if (status === 404) {
        error = `Story "${slug}" not found`;
      }

      console.warn(`Storyblok fetch error (${slug}):`, e?.message);
      return { story: null, error };
    }
  }

  async function fetchStoryWithFallbacks(slugs: string[]) {
    for (const slug of slugs) {
      const result = await fetchStory(slug);
      if (result.story) {
        return result;
      }
    }
    return { story: null, error: `No stories found for: ${slugs.join(", ")}` };
  }

  async function fetchStories(params: Record<string, any> = {}) {
    if (!isConfigured.value) {
      return { stories: [], error: "Storyblok not configured" };
    }

    try {
      const storyblokApi = useStoryblokApi();
      const { data } = await storyblokApi.get("cdn/stories", {
        version: version.value,
        ...params,
      });
      return { stories: (data?.stories || []) as any[], error: null };
    } catch (e: any) {
      const status = e?.response?.status;
      let error = "Failed to fetch from Storyblok";

      if (status === 401) {
        error = "Unauthorized - check your access token";
      }

      console.warn("Storyblok fetch error (stories):", e?.message);
      return { stories: [], error };
    }
  }

  return {
    isConfigured,
    version,
    fetchStory,
    fetchStoryWithFallbacks,
    fetchStories,
  };
}
