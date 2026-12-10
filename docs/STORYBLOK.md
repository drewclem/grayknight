# Storyblok setup

Create these in a new Storyblok space. Use technical names exactly as written: the site maps
`snake_case` block names to the Vue files in `app/storyblok/` (e.g. `cta_banner` → `CtaBanner.vue`).
`app/fixtures/sampleContent.ts` has example content for every block, and `npm run dev` → `/sample` renders it.

## .env

```
STORYBLOK_ACCESS_TOKEN=<Settings → Access Tokens → Preview token>
STORYBLOK_VERSION=draft        # use "published" for the production build
STORYBLOK_REGION=eu            # eu | us | ca | ap | cn: the region you picked for the space
```

Visual editor: Settings → Visual Editor → default environment `https://localhost:3000/`
(run `npx nuxi dev --https` or a local proxy, because Storyblok requires https).

## Content structure

```
global            (content type: global)
home              (page)
learn             (page)
about             (page)
faq               (page)
contact           (page)
tournaments/      (folder, content type: tournament)
  january-scholastic-open
```

## Content types

### `page`
| Field | Type |
|---|---|
| body | Blocks: any nestable block below |
| seoTitle | Text |
| seoDescription | Textarea |
| ogImage | Asset (image) |

### `global`
| Field | Type | Notes |
|---|---|---|
| headerNav | Blocks (`nav_item`) | Falls back to Tournaments/Learn/About/FAQ/Contact |
| headerCtaLabel | Text | Default "Register to play" |
| headerCtaLink | Link | Default: next tournament's register link |
| footerNav | Blocks (`nav_item`) | |
| footerTagline | Text | Default "Gray Knight · Coastal Georgia" |
| footerMotto | Text | Default "Play. Learn. Grow." |

### `tournament` (stories go in `tournaments/`)
| Field | Type | Notes |
|---|---|---|
| name | Text | |
| date | Date/time | Drives "next tournament" and sorting |
| venueName | Text | |
| address | Textarea | One line per row; the last line (city) shows in the summaries |
| timeControl | Text | e.g. "G/30" |
| checkInText | Textarea | Intro copy in the navy sections band |
| registerLink | Link | |
| description | Richtext | |
| sections | Blocks (`section_row`) | |

The announcement bar shows the earliest tournament with a date in the future, and hides itself when there is none.

## Nestable blocks

| Block | Fields |
|---|---|
| `nav_item` | label (Text), link (Link) |
| `section_row` | name (Text), grades (Text) |
| `hero` | eyebrow, heading, accentHeading, subheading (Textarea), primaryCtaLabel, primaryCtaLink (Link), secondaryCtaLabel, secondaryCtaLink (Link), image (Asset) |
| `featured_tournament` | tournament (Single-option → Stories, restricted to content type `tournament`; leave blank for the next upcoming one), eyebrow, buttonLabel |
| `section_intro` | eyebrow, heading, text (Textarea) |
| `feature_grid` | features (Blocks: `feature`) |
| `feature` | icon (Single-option: knight, rook, pawn, bishop, queen, king), title, text (Textarea), linkLabel, link (Link) |
| `tournament_sections` | useNextTournament (Boolean), tournament (Single-option → Stories, `tournament`), eyebrow, heading, text (Textarea), address (Textarea), ctaLabel, ctaLink (Link), sections (Blocks: `section_row`). Fields left blank are filled from the linked or next tournament |
| `faq` | eyebrow, heading, text (Textarea), linkLabel, link (Link), items (Blocks: `faq_item`) |
| `faq_item` | question (Text), answer (Richtext) |
| `cta_banner` | heading, text (Textarea), buttonLabel, buttonLink (Link), variant (Single-option: mist, navy). Use this for booking links such as Calendly |
| `about_bio` | photo (Asset), eyebrow, name, title, rating, bio (Richtext), credentials (Textarea, one per line) |
| `page_title` | eyebrow, title, titleAccentText, subheading (Textarea) |
| `richtext` | content (Richtext) |
| `contact_form` | showTitle (Boolean), title, description (Textarea), formSpreeId (Text), successMessage (Text) |
| `grid` | columns (Blocks) |

For the **Single-option → Stories** reference fields, the site already sends `resolve_relations`
for `featured_tournament.tournament` and `tournament_sections.tournament`.

## Suggested page recipes

- **home**: hero → featured_tournament → section_intro → feature_grid → tournament_sections (useNextTournament ✓) → faq → cta_banner
- **about**: page_title → about_bio → cta_banner (navy, booking link)
- **learn**: page_title → section_intro → feature_grid → richtext → cta_banner
- **faq**: page_title → faq
- **contact**: page_title → contact_form
