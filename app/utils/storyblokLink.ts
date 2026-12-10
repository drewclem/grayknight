export interface StoryblokLink {
  linktype?: "story" | "url" | "email" | "asset";
  url?: string;
  cached_url?: string;
  email?: string;
  anchor?: string;
  story?: { full_slug?: string };
}

/**
 * Turn a Storyblok multilink field into an href.
 * Story links become site paths ("home" maps to "/"), URL/asset links pass through.
 */
export function resolveLink(link?: StoryblokLink | null): string {
  if (!link) return "";

  if (link.linktype === "email") {
    const email = link.email || link.url;
    return email ? `mailto:${email}` : "";
  }

  if (link.linktype === "story") {
    const slug = (link.story?.full_slug || link.cached_url || "").replace(/\/$/, "");
    if (!slug && !link.anchor) return "";
    const path = !slug || slug === "home" ? "/" : `/${slug}`;
    return link.anchor ? `${path}#${link.anchor}` : path;
  }

  return link.url || link.cached_url || "";
}
