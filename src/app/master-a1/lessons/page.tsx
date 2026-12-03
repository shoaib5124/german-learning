
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

export const metadata: Metadata = {
  title: "German A1 Lessons for Beginners | Daily Deutsch",
  description:
    "Start learning German with beginner-friendly A1 lessons. Explore the German alphabet, pronunciation, everyday conversations, vocabulary and essential grammar topics.",
  openGraph: {
    title: "German A1 Lessons for Beginners | Daily Deutsch",
    description:
      "Start your German learning journey with structured A1 lessons and beginner-friendly explanations.",
    type: "website",
  },
};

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

// Only completed and published lessons should be added here.
const availableLessonIds = new Set([
  "german-alphabet",
]);

const units: Unit[] = [
  {
    number: "01",
    title: "The German Alphabet",
    description:
      "Start your German journey by learning the letters, pronunciation, and special characters of the German language.",
    lessons: [
      {
        id: "german-alphabet",
        number: 1,
        title: "The German Alphabet",
        description:
          "Learn all 26 German letters, their pronunciation, umlauts (ä, ö, ü), and the special character ß.",
        duration: "15 min",
      },
    ],
  },

  {
    number: "02",
    title: "First Conversations",
    description:
      "Build confidence in your first German conversations with essential greetings and everyday expressions.",
    lessons: [
      {
        id: "greetings",
        number: 2,
        title: "Greetings",
        description:
          "Learn common German greetings, polite expressions, and ways to say goodbye.",
        duration: "10 min",
      },
      {
        id: "introducing-yourself",
        number: 3,
        title: "Introducing Yourself",
        description:
          "Learn how to say your name, introduce yourself, and ask others for their names.",
        duration: "12 min",
      },
      {
        id: "where-are-you-from",
        number: 4,
        title: "Where Are You From?",
        description:
          "Talk about your country, hometown, nationality, and the languages you speak.",
        duration: "12 min",
      },
      {
        id: "numbers-and-age",
        number: 5,
        title: "Numbers & Age",
        description:
          "Learn German numbers and how to ask and answer questions about age.",
        duration: "15 min",
      },
    ],
  },

  {
    number: "03",
    title: "About Me",
    description:
      "Learn how to share personal information and talk about your background, occupation, and everyday identity.",
    lessons: [
      {
        id: "personal-information",
        number: 6,
        title: "Personal Information",
        description:
          "Talk about your name, address, phone number, and other important personal details.",
        duration: "15 min",
      },
      {
        id: "countries-and-languages",
        number: 7,
        title: "Countries & Languages",
        description:
          "Learn country names, nationalities, and how to talk about the languages you speak.",
        duration: "12 min",
      },
      {
        id: "jobs-and-occupations",
        number: 8,
        title: "Jobs & Occupations",
        description:
          "Learn common German job names and how to describe your occupation.",
        duration: "15 min",
      },
      {
        id: "talking-about-yourself",
        number: 9,
        title: "Talking About Yourself",
        description:
          "Combine what you have learned to introduce yourself using simple German sentences.",
        duration: "18 min",
      },
    ],
  },

  {
    number: "04",
    title: "Family & Friends",
    description:
      "Build your vocabulary and learn to describe your family, friends, and the people around you.",
    lessons: [
      {
        id: "family-members",
        number: 10,
        title: "Family Members",
        description:
          "Learn essential German vocabulary for family members and relationships.",
        duration: "12 min",
      },
      {
        id: "describing-people",
        number: 11,
        title: "Describing People",
        description:
          "Describe people's appearance and personality using simple German words.",
        duration: "15 min",
      },
      {
        id: "my-family",
        number: 12,
        title: "My Family",
        description:
          "Learn to introduce your family and talk about your relatives in German.",
        duration: "15 min",
      },
    ],
  },

  {
    number: "05",
    title: "Everyday Life",
    description:
      "Learn useful German expressions for daily routines, schedules, hobbies, and free-time activities.",
    lessons: [
      {
        id: "daily-routine",
        number: 13,
        title: "Daily Routine",
        description:
          "Describe your everyday activities and talk about what you do during a normal day.",
        duration: "15 min",
      },
      {
        id: "days-and-times",
        number: 14,
        title: "Days & Times",
        description:
          "Learn the days of the week, telling the time, and discussing everyday schedules.",
        duration: "12 min",
      },
      {
        id: "free-time",
        number: 15,
        title: "Free Time",
        description:
          "Talk about your hobbies, interests, and the activities you enjoy doing.",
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

  const availableLessons = units.reduce(
    (total, unit) =>
      total +
      unit.lessons.filter((lesson) =>
        availableLessonIds.has(lesson.id)
      ).length,
    0
  );

  return (
    <main className="min-h-screen bg-[#FFF9F1] text-[#191D20]">

      {/* Page Introduction */}
      <header className="px-4 pb-12 pt-16 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="mx-auto w-full max-w-[1440px]">

          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-[#F4B400] bg-[#FFFCF6] px-4 py-2 text-xs font-semibold tracking-wide text-[#414141] sm:text-sm">
              <span aria-hidden="true">🇩🇪</span>
              German Learning · A1 Beginner
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              German A1{" "}
              <span className="text-[#D92724]">
                Lessons
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#555555] sm:text-base sm:leading-8 lg:text-lg">
              Begin learning German with structured,
              beginner-friendly lessons. Start with the alphabet
              and explore essential conversations, personal
              introductions, family, and everyday topics as
              more lessons become available.
            </p>

            {/* Course Statistics */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-[#414141] sm:gap-x-10">

              <span>
                <span className="font-bold text-[#D92724]">
                  {units.length}
                </span>{" "}
                Learning Units
              </span>

              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[#D8CBB9]"
              />

              <span>
                <span className="font-bold text-[#D92724]">
                  {availableLessons}
                </span>{" "}
                Available {availableLessons === 1 ? "Lesson" : "Lessons"}
              </span>

              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[#D8CBB9]"
              />

              <span>Beginner Level</span>

            </div>
          </div>
        </div>
      </header>

      {/* Lessons Collection */}
      <div className="mx-auto w-full max-w-[1440px] space-y-14 px-4 pb-20 sm:space-y-16 sm:px-6 sm:pb-24 lg:space-y-20 lg:px-8">

        {units.map((unit) => (
          <section
            key={unit.number}
            aria-labelledby={`unit-${unit.number}`}
          >

            {/* Unit Heading */}
            <div className="mb-6 sm:mb-8">

              <div className="mb-3 flex items-center gap-3">

                <span className="inline-flex shrink-0 items-center rounded-md bg-[#D92724] px-3 py-1.5 text-xs font-bold tracking-wider text-white">
                  UNIT {unit.number}
                </span>

                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-[#E9DCCB]"
                />

              </div>

              <h2
                id={`unit-${unit.number}`}
                className="text-2xl font-bold tracking-tight text-[#191D20] sm:text-3xl"
              >
                {unit.title}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-7 text-[#555555] sm:text-base">
                {unit.description}
              </p>

            </div>

            {/* Lesson Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {unit.lessons.map((lesson) => {
                const isAvailable = availableLessonIds.has(lesson.id);

                const cardContent = (
                  <>
                    {/* Number and Arrow */}
                    <div className="flex items-center justify-between">

                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E9] text-sm font-bold text-[#D92724]">
                        {String(lesson.number).padStart(2, "0")}
                      </span>

                      {isAvailable && (
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E9DCCB] text-[#555555] transition-colors duration-200 group-hover:border-[#D92724] group-hover:bg-[#D92724] group-hover:text-white">

                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          />

                        </span>
                      )}

                    </div>

                    {/* Lesson Information */}
                    <div className="mt-5">

                      <h3
                        className={`text-lg font-bold tracking-tight text-[#191D20] sm:text-xl ${
                          isAvailable
                            ? "transition-colors group-hover:text-[#D92724]"
                            : ""
                        }`}
                      >
                        {lesson.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#666666]">
                        {lesson.description}
                      </p>

                    </div>

                    {/* Lesson Status */}
                    <div className="mt-auto flex items-center gap-2 pt-6 text-xs font-medium">

                      {isAvailable ? (
                        <>
                          <Clock3
                            aria-hidden="true"
                            className="h-4 w-4 text-[#777777]"
                          />

                          <span className="text-[#777777]">
                            {lesson.duration}
                          </span>

                          <span className="ml-auto font-semibold text-[#D92724] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                            Start lesson
                          </span>
                        </>
                      ) : (
                        <span className="inline-flex items-center rounded-full border border-[#E9DCCB] bg-[#FFF9F1] px-3 py-1.5 font-semibold text-[#777777]">
                          Coming Soon
                        </span>
                      )}

                    </div>
                  </>
                );

                const cardClassName = `
                  flex min-w-0 min-h-[210px] flex-col
                  rounded-2xl border border-[#E9DCCB]
                  bg-white p-5 shadow-sm
                  sm:p-6
                  ${
                    isAvailable
                      ? "group transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-[#D92724]/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92724] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9F1] motion-reduce:transform-none motion-reduce:transition-none"
                      : "cursor-not-allowed opacity-80"
                  }
                `;

                return isAvailable ? (
                  <Link
                    key={lesson.id}
                    href={`/master-a1/lessons/${lesson.id}`}
                    prefetch={false}
                    aria-label={`Open lesson ${lesson.number}: ${lesson.title}`}
                    className={cardClassName}
                  >
                    {cardContent}
                  </Link>
                ) : (
                  <div
                    key={lesson.id}
                    className={cardClassName}
                    aria-disabled="true"
                  >
                    {cardContent}
                  </div>
                );
              })}

            </div>
          </section>
        ))}

      </div>

    </main>
  );
}
