// Storyblok datetime fields come back as "YYYY-MM-DD HH:mm"
export function parseStoryblokDate(value?: string): Date | null {
  if (!value) return null;
  const date = new Date(value.replace(" ", "T"));
  return Number.isNaN(date.getTime()) ? null : date;
}

function format(value: string | undefined, options: Intl.DateTimeFormatOptions) {
  const date = parseStoryblokDate(value);
  if (!date) return value || "";
  return new Intl.DateTimeFormat("en-US", options).format(date);
}

/** "Saturday, January 23, 2027, 9:00 AM" */
export function formatEventDate(value?: string) {
  return format(value, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** "January 23, 2027" */
export function formatLongDate(value?: string) {
  return format(value, { month: "long", day: "numeric", year: "numeric" });
}

/** "Saturday, January 23" */
export function formatWeekdayDate(value?: string) {
  return format(value, { weekday: "long", month: "long", day: "numeric" });
}

/** Pieces for the big calendar-style date: { day: "23", month: "Jan", year: "2027" } */
export function dateParts(value?: string) {
  const date = parseStoryblokDate(value);
  if (!date) return null;
  return {
    day: String(date.getDate()),
    month: new Intl.DateTimeFormat("en-US", { month: "short" }).format(date),
    year: String(date.getFullYear()),
  };
}
