
export const progress = {
  total: 24,
  current: 12,
  currentTitle: "Introducing Yourself",
  currentLessonPercent: 68,
};

// Allowed course card icon keys and visual tones
export type CourseAreaKey =
  | "lessons"
  | "exercises"
  | "grammar"
  | "vocabulary";

export type CourseTone =
  | "primary"
  | "accent"
  | "sand"
  | "mixed";

interface CourseArea {
  key: CourseAreaKey;
  title: string;
  description: string;
  stat: string;
  cta: string;
  href: string;
  tone: CourseTone;
}

export const courseAreas: CourseArea[] = [
  {
    key: "lessons",
    title: "Lessons",
    description:
      "Follow structured A1 lessons that gradually build your German from the basics.",
    stat: "24 Lessons",
    cta: "Explore Lessons",
    href: "/a1/lessons",
    tone: "primary",
  },
  {
    key: "exercises",
    title: "Exercises",
    description:
      "Practice what you learn with interactive exercises designed to strengthen your understanding.",
    stat: "120+ Exercises",
    cta: "Practice Now",
    href: "/a1/exercises",
    tone: "accent",
  },
  {
    key: "grammar",
    title: "Grammar",
    description:
      "Understand essential German grammar with clear explanations and practical examples.",
    stat: "18 Grammar Topics",
    cta: "Learn Grammar",
    href: "/a1/grammar",
    tone: "sand",
  },
  {
    key: "vocabulary",
    title: "Vocabulary",
    description:
      "Build the essential A1 vocabulary you need for everyday German conversations.",
    stat: "600+ Words",
    cta: "Learn Vocabulary",
    href: "/a1/vocabulary",
    tone: "mixed",
  },
];

export type JourneyTone = "primary" | "accent";

interface JourneyStep {
  title: string;
  text: string;
  tone: JourneyTone;
}

export const journey: JourneyStep[] = [
  {
    title: "Foundations",
    text: "Alphabet, sounds, greetings and your first sentences.",
    tone: "primary",
  },
  {
    title: "Everyday German",
    text: "Numbers, time, food, family and daily routines.",
    tone: "primary",
  },
  {
    title: "Grammar essentials",
    text: "Articles, verb conjugation, cases and word order.",
    tone: "accent",
  },
  {
    title: "Real-world practice",
    text: "Ordering, asking directions and short conversations.",
    tone: "accent",
  },
  {
    title: "A1 review",
    text: "Consolidate everything and check your readiness.",
    tone: "accent",
  },
];
