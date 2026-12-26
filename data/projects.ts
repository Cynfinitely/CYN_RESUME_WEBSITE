export type ProjectCategory =
  "Product" | "Game" | "Utility" | "Business" | "Community";

export type Project = {
  name: string;
  category: ProjectCategory;
  description: string;
  features: string[];
  tech: string[];
  preview?: { src: string; alt: string };
  githubUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
};

export const projects: Project[] = [
  {
    name: "CynSeat",
    preview: {
      src: "/img/seat.jpg",
      alt: "CynSeat event storefront and organizer registration",
    },
    category: "Community",
    description:
      "Free ticketing for NGOs and event organizers. Organizers draw seating plans, price each section and check guests in by QR code. A concert in Vantaa is one example of a paid event listed on CynSeat.",
    features: [
      "Guided event setup with ticket previews",
      "Supporter tickets let buyers choose an amount above the organizer’s minimum",
      "Named complimentary crew passes with printable QR codes",
      "Event-specific percentage discounts for reserved seats and general admission",
      "General admission, reserved seats, and age-group fares",
      "QR and PDF tickets, door check-in, and attendee exports",
      "English, Finnish, and Turkish localization",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle",
      "Better Auth",
      "Stripe",
    ],
    githubUrl: "https://github.com/Cynfinitely/cynseat",
    liveUrl: "https://cynseat.com",
  },
  {
    name: "Engoryx",
    category: "Product",
    description:
      "Multi-tenant engineering-management platform for leads and developers. Metrics are transparent and evidence-backed, with no developer performance score.",
    features: [
      "Team dashboard with blockers first and links to overdue or unassigned work",
      "Goal points across GitHub projects, with date filters and CSV export",
      "Pull-request reports show which issues each change closed",
      "Career tracks and weekly delivery assessments",
      "Project plans, milestones, and daily reports for teams working without GitHub",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Drizzle",
      "Tailwind CSS",
    ],
    isPrivate: true,
  },
  {
    name: "Exilewise",
    preview: {
      src: "/img/exile.jpg",
      alt: "Exilewise homepage with the game selector and build planner",
    },
    category: "Game",
    description:
      "Free tools and guides for Path of Exile 1 and 2. Compare your current build with a target and generate a prompt for an upgrade plan.",
    features: [
      "Item modifiers, live material prices and a reforging reference",
      "Import two Path of Building codes to compare equipment and upgrades",
      "PoE 1 Covens viscera tools and a Temple of Atzoatl farming guide",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "SQLite", "Drizzle"],
    githubUrl: "https://github.com/Cynfinitely/exilewise",
    liveUrl: "https://exilewise.com",
  },
  {
    name: "EchoScribe",
    preview: {
      src: "/img/echo.jpg",
      alt: "EchoScribe upload, transcription and subtitle export controls",
    },
    category: "Utility",
    description:
      "Transcribe a recording with Whisper, review the transcript, then export text, SRT or WebVTT subtitles, or JSON.",
    features: [
      "Browser uploads for both audio and video, including MP3",
      "Language choices matched to the selected Whisper model",
      "Temporary downloads expire automatically on the hosted demo",
      "Queued transcription jobs with upload size checks and a persistent model cache in Docker",
    ],
    tech: ["Python", "FastAPI", "OpenAI Whisper", "Docker"],
    githubUrl: "https://github.com/Cynfinitely/EchoScribe",
    liveUrl: "https://huggingface.co/spaces/Cynfinitely/EchoScribe",
  },
  {
    name: "Control",
    category: "Product",
    description:
      "Invite-only personal life-management app — todos, goals, budget, health, journal, food, exercise, religious practice, career, networking, and cross-area reports. Cloud PostgreSQL so it works on Mac, desktop, and iPhone.",
    features: [
      "Recurring weekday plans with date overrides and Normal, Busy and Recovery modes",
      "Discord reminders scheduled in the user’s time zone and weekly progress reviews",
      "Each user switches modules on and off",
      "Budget with bank CSV import",
      "Health and migraine diary, journal, food logging, and meal planning",
      "Workout history, training consistency, strength records, and body-weight trends",
      "Daily contact queue with per-person check-in intervals, follow-ups, and snoozing",
      "Time slots, category filters, and drag-and-drop task ordering",
      "Reports with date ranges, period comparisons, and trend charts",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/Cynfinitely/Control",
    liveUrl: "https://control-two-psi.vercel.app",
  },
  {
    name: "Rüyamda",
    category: "Business",
    description:
      "Turkish-language service where customers submit dreams and receive written interpretations from human interpreters.",
    features: [
      "Customer dashboard for submissions, interpretations, and personal data exports",
      "Payment review with correctable transfer references and records of external refunds",
      "Private drafts for interpreters working on assigned submissions",
      "Email delivery updates with retries when delivery fails",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Auth.js",
      "Tailwind CSS",
    ],
    liveUrl: "https://ruyamda.vercel.app",
    isPrivate: true,
  },
  {
    name: "MTS Security",
    category: "Business",
    description:
      "German and English website for an Augsburg security company. Clients can explore services and request a quote in either language.",
    features: [
      "Service pages generated by a dependency-free Node.js build",
      "Bilingual quote forms retain enquiry details when a field needs correction",
      "A4-printable service guides and a careers enquiry page",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/Cynfinitely/mtssecurity",
    liveUrl: "https://www.mts-sicherheit.com",
  },
  {
    name: "Gloamflux",
    category: "Game",
    description:
      "A 2D shadow platformer with four playable levels and an original looping chiptune. In the Gilded Downpour, gold marks warn where the next drops of light will land.",
    features: [
      "Shed half your shadow and absorb it at a darkness well to restore jump height",
      "Dodge prism volleys in the gallery to unlock the foundry",
      "Advance directly to the next level and resume from saved progress",
    ],
    tech: ["Godot 4", "GDScript"],
    isPrivate: true,
  },
  {
    name: "AquiReminder",
    category: "Utility",
    description:
      "Chrome extension that reminds you to stay hydrated. Set a timer and get alerts with sound even when the popup is closed.",
    features: [
      "Editable intervals, reminder sound controls, and keyboard navigation",
      "Remembers the last interval after stopping and reopening the timer",
      "Acknowledge, snooze, or pause a reminder",
      "Available in six languages",
    ],
    tech: ["JavaScript", "Chrome Extension API"],
    githubUrl: "https://github.com/Cynfinitely/AquiReminder",
  },
];
