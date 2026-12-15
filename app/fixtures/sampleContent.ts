// Sample content matching the design mockup. Used by the dev-only /sample page
// and as a reference when entering content in Storyblok.
import type { TournamentStory } from "~/composables/useTournaments";

const story = (slug: string) => ({
  linktype: "story" as const,
  cached_url: slug,
});
const url = (href: string) => ({ linktype: "url" as const, url: href });

const p = (text: string) => ({
  type: "doc",
  content: [{ type: "paragraph", content: [{ type: "text", text }] }],
});

export const sampleTournament: TournamentStory = {
  uuid: "sample-tournament",
  name: "January Scholastic & Open",
  slug: "january-scholastic-open",
  full_slug: "tournaments/january-scholastic-open",
  content: {
    _uid: "t1",
    component: "tournament",
    name: "January Scholastic & Open",
    date: "2027-01-23 08:30",
    venueName: "Calvary Baptist Church",
    address: "3105 Wildwood Drive\nBrunswick, GA 31520",
    timeControl: "G/30",
    checkInText:
      "Bring your school team, compete individually, or enter the adult section. Check-in runs from 8:30 to 9:30 a.m.",
    registerLink: url("https://example.com/register"),
    sections: [
      { _uid: "s1", name: "Primary", grades: "Grades K–3" },
      { _uid: "s2", name: "Elementary", grades: "Grades 4–5" },
      { _uid: "s3", name: "Middle School", grades: "Grades 6–8" },
      { _uid: "s4", name: "High School", grades: "Grades 9–12" },
      { _uid: "s5", name: "Open", grades: "Adults" },
    ],
  },
};

export const sampleHome = {
  _uid: "page",
  component: "page",
  seoTitle: "GrayKnight",
  body: [
    {
      _uid: "hero",
      component: "hero",
      eyebrow: "Chess in coastal Georgia",
      heading: "Great minds.",
      accentHeading: "Greater moves.",
      subheading:
        "Discover the game, challenge yourself, and find your people. Competitive chess and opportunities to learn for every generation.",
      primaryCtaLabel: "Register for a tournament",
      primaryCtaLink: story("tournaments"),
      secondaryCtaLabel: "Explore GrayKnight",
      secondaryCtaLink: story("about"),
    },
    {
      _uid: "ft",
      component: "featured_tournament",
      tournament: sampleTournament,
    },
    {
      _uid: "intro",
      component: "section_intro",
      eyebrow: "More than a game",
      heading: "A place at the board for everyone.",
      text: "Whether you're learning your first opening or preparing for your next competition, chess brings people together through curiosity, discipline, and the joy of the game.",
    },
    {
      _uid: "fg",
      component: "feature_grid",
      features: [
        {
          _uid: "f1",
          component: "feature",
          icon: "knight",
          title: "Compete",
          text: "Put your skills to the test, meet local players, and experience the excitement of over-the-board chess.",
          linkLabel: "Tournament information",
          link: story("tournaments"),
        },
        {
          _uid: "f2",
          component: "feature",
          icon: "rook",
          title: "Learn",
          text: "Build confidence at the board with lessons, books, and exercises from National Master Donny Gray.",
          linkLabel: "Explore chess resources",
          link: story("learn"),
        },
        {
          _uid: "f3",
          component: "feature",
          icon: "pawn",
          title: "Connect",
          text: "From ambitious young players to lifelong chess enthusiasts, there's room at the table for every experience level.",
          linkLabel: "Get in touch",
          link: story("contact"),
        },
      ],
    },
    {
      _uid: "ts",
      component: "tournament_sections",
      tournament: sampleTournament,
      heading: "Find your section.",
    },
    {
      _uid: "faq",
      component: "faq",
      eyebrow: "Before you play",
      heading: "Good to know.",
      text: "Everything you need to feel ready for tournament day.",
      linkLabel: "More questions and answers",
      link: story("faq"),
      items: [
        {
          _uid: "q1",
          question: "What time should I arrive?",
          answer: p(
            "Check-in runs from 8:30 to 9:30 a.m. Round one starts shortly after.",
          ),
        },
        {
          _uid: "q2",
          question: "Can I play in a higher section?",
          answer: p(
            "Yes. Players may play up into an older section, but not down.",
          ),
        },
        {
          _uid: "q3",
          question: "How are school teams scored?",
          answer: p(
            "A team's score is the total of its top four players in a section.",
          ),
        },
        {
          _uid: "q4",
          question: "How do I register?",
          answer: p(
            "Use the register button on the tournament page. Registration closes the night before.",
          ),
        },
      ],
    },
    {
      _uid: "cta",
      component: "cta_banner",
      heading: "Make your next move.",
      text: "Discover coaching, endgame practice, and chess books.",
      buttonLabel: "View learning resources",
      buttonLink: story("learn"),
    },
  ],
};

export const sampleAbout = {
  _uid: "about-page",
  component: "page",
  body: [
    {
      _uid: "bio",
      component: "about_bio",
      eyebrow: "Meet your coach",
      name: "Donny Gray",
      title: "National Master",
      rating: "USCF 2200+",
      bio: p(
        "Placeholder bio: Donny's background, coaching approach, and what students can expect from lessons.",
      ),
      credentials:
        "National Master title\nScholastic coach\nTournament director",
    },
    {
      _uid: "book",
      component: "cta_banner",
      variant: "navy",
      heading: "Book a lesson.",
      text: "Private and small-group coaching for every level.",
      buttonLabel: "Book a time",
      buttonLink: url("https://calendly.com/"),
    },
  ],
};

export const sampleResources = {
  _uid: "resources-page",
  component: "page",
  body: [
    {
      _uid: "res-title",
      component: "page_title",
      eyebrow: "Resources",
      title: "Keep improving between games.",
      subheading:
        "Lessons, practice, and books from National Master Donny Gray.",
    },
    {
      _uid: "res-sites",
      component: "resource_grid",
      eyebrow: "Donny's sites",
      heading: "Train, practice, and play.",
      items: [
        {
          _uid: "r1",
          component: "resource_card",
          title: "Private Chess Lessons",
          text: "One-on-one chess coaching for all ages and all skill levels.",
          linkLabel: "Visit ChessExercise.com",
          link: url("https://www.chessexercise.com"),
        },
        {
          _uid: "r2",
          component: "resource_card",
          title: "Endgame Practice",
          text: "Sharpen your skills with interactive endgame exercises and lessons.",
          linkLabel: "Visit ChessThinker.com",
          link: url("https://www.chessthinker.com"),
        },
        {
          _uid: "r3",
          component: "resource_card",
          title: "OctoBounce Game",
          text: "A fast-paced game for all ages.",
          linkLabel: "Learn about OctoBounce",
          link: url("https://example.com/octobounce"), // TODO: real URL
        },
      ],
    },
    {
      _uid: "res-books",
      component: "book_shelf",
      eyebrow: "Books",
      heading: "Books by Donny Gray.",
      books: [
        {
          _uid: "b1",
          component: "book",
          title: "The Ultimate Manual of Chess",
          subtitle: "Volume 1",
          link: url("https://www.amazon.com/"),
        },
        {
          _uid: "b2",
          component: "book",
          title: "The Ultimate Manual of Chess",
          subtitle: "Volume 2",
          link: url("https://www.amazon.com/"),
        },
        {
          _uid: "b3",
          component: "book",
          title: "Papa Don's Amazing Bedtime Stories",
          subtitle: "Volume 1",
          link: url("https://www.amazon.com/"),
        },
        {
          _uid: "b4",
          component: "book",
          title: "Papa Don's Amazing Bedtime Stories",
          subtitle: "Volume 2",
          link: url("https://www.amazon.com/"),
        },
      ],
    },
  ],
};
