import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

type Lesson = {
  id: string;
  number: number;
  title: string;
  description: string;
  duration: string;
};

type Unit = {
  number: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

const units: Unit[] = [
  {
    number: "01",
    title: "First Conversations",
    description:
      "Learn the basics you need for your first conversations in German.",
    lessons: [
      {
        id: "greetings",
        number: 1,
        title: "Greetings",
        description:
          "Learn common German greetings and ways to say goodbye.",
        duration: "10 min",
      },
      {
        id: "introducing-yourself",
        number: 2,
        title: "Introducing Yourself",
        description:
          "Learn how to say your name and introduce yourself.",
        duration: "12 min",
      },
      {
        id: "where-are-you-from",
        number: 3,
        title: "Where Are You From?",
        description:
          "Talk about where you are from and the languages you speak.",
        duration: "12 min",
      },
      {
        id: "numbers-and-age",
        number: 4,
        title: "Numbers & Age",
        description:
          "Learn numbers and talk about your age.",
        duration: "15 min",
      },
    ],
  },

  {
    number: "02",
    title: "About Me",
    description:
      "Learn how to give basic information about yourself and what you do.",
    lessons: [
      {
        id: "personal-information",
        number: 5,
        title: "Personal Information",
        description:
          "Talk about your name, address, phone number, and basic information.",
        duration: "15 min",
      },
      {
        id: "countries-and-languages",
        number: 6,
        title: "Countries & Languages",
        description:
          "Talk about countries, nationalities, and languages.",
        duration: "12 min",
      },
      {
        id: "jobs-and-occupations",
        number: 7,
        title: "Jobs & Occupations",
        description:
          "Learn how to talk about your job and what you do.",
        duration: "15 min",
      },
      {
        id: "talking-about-yourself",
        number: 8,
        title: "Talking About Yourself",
        description:
          "Use what you have learned to talk about yourself.",
        duration: "18 min",
      },
    ],
  },

  {
    number: "03",
    title: "Family & Friends",
    description:
      "Learn how to talk about your family, friends, and people around you.",
    lessons: [
      {
        id: "family-members",
        number: 9,
        title: "Family Members",
        description:
          "Learn the essential German words for family members.",
        duration: "12 min",
      },
      {
        id: "describing-people",
        number: 10,
        title: "Describing People",
        description:
          "Describe people using simple German words and sentences.",
        duration: "15 min",
      },
      {
        id: "my-family",
        number: 11,
        title: "My Family",
        description:
          "Talk about your family and the people in your life.",
        duration: "15 min",
      },
    ],
  },

  {
    number: "04",
    title: "Everyday Life",
    description:
      "Talk about your daily routine, schedule, and free time.",
    lessons: [
      {
        id: "daily-routine",
        number: 12,
        title: "Daily Routine",
        description:
          "Describe what you do during a normal day.",
        duration: "15 min",
      },
      {
        id: "days-and-times",
        number: 13,
        title: "Days & Times",
        description:
          "Talk about days, times, and everyday schedules.",
        duration: "12 min",
      },
      {
        id: "free-time",
        number: 14,
        title: "Free Time",
        description:
          "Talk about your hobbies and what you like doing.",
        duration: "15 min",
      },
    ],
  },
];
export default function A1LessonsPage() {
  const totalLessons = units.reduce(
    (total, unit) => total + unit.lessons.length,
    0
  );

  return (
    <main className="min-h-screen bg-bg text-text">
      {/* Page heading */}
      <header className="px-5 pb-12 pt-16 text-center sm:px-8 sm:pb-14 sm:pt-20">
        <div className="mx-auto max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-text/10 bg-white px-3 py-1.5 text-xs font-medium text-text/65">
            <span className="h-2 w-2 rounded-full bg-primary" />
            German · A1 Beginner
          </span>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            All A1 Lessons
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-text/60 sm:text-base">
            Build your German step by step, from your first
            words to everyday conversations.
          </p>

          <p className="mt-4 text-sm text-text/45">
            {units.length} units
            <span className="mx-2">·</span>
            {totalLessons} lessons
          </p>
        </div>
      </header>

      {/* Units and lessons */}
      <div className="mx-auto max-w-5xl space-y-14 px-5 pb-20 sm:space-y-16 sm:px-8 sm:pb-24">
        {units.map((unit) => (
          <section
            key={unit.number}
            aria-labelledby={`unit-${unit.number}`}
          >
            {/* Unit heading */}
            <div className="mb-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                  Unit {unit.number}
                </span>

                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-text/10"
                />
              </div>

              <h2
                id={`unit-${unit.number}`}
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {unit.title}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-text/55">
                {unit.description}
              </p>
            </div>

            {/* Lesson cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {unit.lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`/a1/lessons/${lesson.id}`}
                  aria-label={`Open lesson ${lesson.number}: ${lesson.title}`}
                  className="
                    group flex min-h-[180px] flex-col
                    rounded-2xl border border-text/10
                    bg-white p-5 sm:p-6
                    transition-[border-color,box-shadow,transform]
                    duration-200
                    hover:-translate-y-0.5
                    hover:border-primary/30
                    hover:shadow-md
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-primary
                    focus-visible:ring-offset-2
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                  "
                >
                  {/* Lesson number and arrow */}
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-bg text-sm font-semibold text-text/65">
                      {String(lesson.number).padStart(2, "0")}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-text/10 text-text/45 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>

                  {/* Lesson information */}
                  <div className="mt-5">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {lesson.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-text/60">
                      {lesson.description}
                    </p>
                  </div>

                  {/* Lesson duration */}
                  <div className="mt-auto flex items-center gap-2 pt-5 text-xs text-text/45">
                    <Clock3
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                    />
                    <span>{lesson.duration}</span>

                    <span className="ml-auto font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      Start lesson
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}