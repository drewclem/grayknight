import type { StoryblokLink } from "~/utils/storyblokLink";

export interface SectionRow {
  _uid: string;
  name: string;
  grades?: string;
}

export interface TournamentContent {
  _uid: string;
  component: "tournament";
  name?: string;
  date?: string;
  venueName?: string;
  address?: string;
  timeControl?: string;
  checkInText?: string;
  registerLink?: StoryblokLink;
  description?: any;
  sections?: SectionRow[];
}

export interface TournamentStory {
  uuid: string;
  name: string;
  slug: string;
  full_slug: string;
  content: TournamentContent;
}

/** Storyblok datetime filters want "YYYY-MM-DD HH:mm" in UTC */
function storyblokNow() {
  return new Date().toISOString().slice(0, 16).replace("T", " ");
}

export function useTournaments() {
  const { fetchStories } = useStoryblokContent();

  async function fetchTournaments(when: "upcoming" | "past" | "all" = "all") {
    const filter =
      when === "all"
        ? {}
        : {
            filter_query: {
              date: { [when === "upcoming" ? "gt_date" : "lt_date"]: storyblokNow() },
            },
          };

    const { stories, error } = await fetchStories({
      starts_with: "tournaments/",
      content_type: "tournament",
      sort_by: `content.date:${when === "past" ? "desc" : "asc"}`,
      per_page: 100,
      ...filter,
    });

    return { tournaments: stories as TournamentStory[], error };
  }

  return { fetchTournaments };
}

/**
 * The next tournament on the calendar, shared across the layout and blocks so
 * it is only fetched once per page load.
 */
export async function useNextTournament() {
  const next = useState<TournamentStory | null | undefined>(
    "next-tournament",
    () => undefined,
  );

  if (next.value === undefined) {
    const { fetchTournaments } = useTournaments();
    const { tournaments } = await fetchTournaments("upcoming");
    next.value = tournaments[0] || null;
  }

  return next;
}

/**
 * Normalise a tournament reference field. Depending on how the field was set up
 * in Storyblok it arrives as a resolved story, a bare UUID (unresolved), or an
 * array of either (multi-option / References fields). Returns the first
 * resolved story with content, or null so callers fall back to the next one.
 */
export function pickTournament(value: unknown): TournamentStory | null {
  const first = Array.isArray(value) ? value[0] : value;
  if (first && typeof first === "object" && "content" in first && (first as any).content) {
    return first as TournamentStory;
  }
  return null;
}

export function tournamentPath(story?: Pick<TournamentStory, "full_slug"> | null) {
  return story?.full_slug ? `/${story.full_slug.replace(/\/$/, "")}` : "/tournaments";
}
