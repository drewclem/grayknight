# Gray Knight

Static marketing site for Gray Knight, chess with National Master Donny Gray in coastal Georgia.
It is built with Nuxt 4 (SPA, static output), Storyblok, Reka UI and Tailwind, and was forked from `gicc-site`.

## Setup

```bash
cp .env.example .env   # add the Storyblok preview token and region
npm install
npm run dev
```

The project uses Node 22. Storyblok schema and content setup are in [docs/STORYBLOK.md](docs/STORYBLOK.md).

`/sample` (dev only) renders every block with the sample content in `app/fixtures/sampleContent.ts`,
so it works without Storyblok.

## Structure

```
app/
├── assets/css/       # Global styles, .site-container, .checker-bg
├── components/ui/    # Typography, Stack, Button, Eyebrow, ChessIcon, Accordion, form inputs
├── composables/      # useStoryblokContent, useTournaments / useNextTournament
├── fixtures/         # Sample content for /sample
├── layouts/          # Announcement bar, header, footer
├── pages/            # index, [...slug], tournaments/, sample (dev)
├── storyblok/        # One component per Storyblok block
└── utils/            # resolveLink (Storyblok links), date formatting
```

## Build

```bash
STORYBLOK_VERSION=published npm run generate   # outputs .output/public (symlinked as dist/)
```
