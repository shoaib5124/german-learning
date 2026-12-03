
import Link from "next/link";
import {
  BookOpen,
  Dumbbell,
  Languages,
  SpellCheck,
  ArrowRight,
} from "lucide-react";

const learningItems = [
  {
    title: "Lessons",
    description:
      "Learn German step by step with structured A1 lessons.",
    icon: BookOpen,
    href: "/master-a1/lessons",
    button: "Start learning",
    available: true,
  },
  {
    title: "Exercises",
    description:
      "Practice what you learn with interactive exercises.",
    icon: Dumbbell,
    href: null,
    button: "Coming Soon",
    available: false,
  },
  {
    title: "Vocabulary",
    description:
      "Learn essential words and phrases for everyday German.",
    icon: Languages,
    href: null,
    button: "Coming Soon",
    available: false,
  },
  {
    title: "Grammar",
    description:
      "Understand the essential grammar you need for A1.",
    icon: SpellCheck,
    href: null,
    button: "Coming Soon",
    available: false,
  },
];

export default function A1CourseHero() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F1] text-[#191D20]">
      {/* Decorative background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#F4B400]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#D92724]/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">

        {/* Hero introduction */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E9DCCB] bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#D92724]" />

            <span className="text-xs font-semibold tracking-wide text-[#555555] sm:text-sm">
              STRUCTURED GERMAN LEARNING · A1
            </span>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-[#191D20] sm:text-5xl lg:text-6xl">
            Start learning German
            <span className="mt-1 block text-[#D92724]">
              from the very beginning.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#555555] sm:text-lg">
            Build your German foundation with practical lessons,
            essential vocabulary, clear grammar, and plenty of practice.
            Learn step by step and develop the confidence to use German
            in everyday situations.
          </p>
        </div>

        {/* Learning section heading */}
        <div className="mb-7 mt-16 sm:mt-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D92724]">
                Your learning path
              </p>

              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#191D20] sm:text-3xl">
                Choose how you want to learn
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#666666] sm:text-base">
                Everything you need to build a strong German A1 foundation.
              </p>
            </div>
          </div>
        </div>

        {/* Learning cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {learningItems.map((item) => {
            const Icon = item.icon;

            const cardContent = (
              <>
                {/* Icon */}
                <div
                  className={`
                    flex h-12 w-12 items-center justify-center
                    rounded-xl
                    bg-[#D92724]/10
                    text-[#D92724]
                    transition-all duration-300
                    ${
                      item.available
                        ? "group-hover:bg-[#D92724] group-hover:text-white"
                        : ""
                    }
                  `}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.9} />
                </div>

                {/* Card content */}
                <div className="mt-6">
                  <h3
                    className={`
                      text-lg font-bold text-[#191D20]
                      transition-colors duration-300
                      ${
                        item.available
                          ? "group-hover:text-[#D92724]"
                          : ""
                      }
                    `}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#666666]">
                    {item.description}
                  </p>
                </div>

                {/* Card CTA */}
                <div
                  className={`
                    mt-auto inline-flex items-center gap-2 pt-7
                    text-sm font-bold
                    ${
                      item.available
                        ? "text-[#D92724] transition-all duration-300 group-hover:gap-3"
                        : "text-[#888888]"
                    }
                  `}
                >
                  {item.button}

                  {item.available && (
                    <ArrowRight
                      className="
                        h-4 w-4
                        transition-transform duration-300
                        group-hover:translate-x-1
                      "
                    />
                  )}
                </div>
              </>
            );

            const cardClassName = `
              group flex min-h-[275px] flex-col
              rounded-2xl
              border border-[#E9DCCB]
              bg-white
              p-6
              shadow-[0_4px_20px_rgba(25,29,32,0.03)]
              transition-all duration-300
              ${
                item.available
                  ? "hover:-translate-y-1.5 hover:border-[#D92724]/40 hover:shadow-[0_14px_35px_rgba(25,29,32,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92724] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF9F1]"
                  : "cursor-not-allowed opacity-80"
              }
            `;

            return item.available && item.href ? (
              <Link
                key={item.title}
                href={item.href}
                className={cardClassName}
              >
                {cardContent}
              </Link>
            ) : (
              <div
                key={item.title}
                className={cardClassName}
                aria-disabled="true"
              >
                {cardContent}
              </div>
            );
          })}
        </div>

        {/* Supporting note */}
        <p className="mt-9 text-center text-xs leading-6 text-[#777777] sm:text-sm">
          Start with the available lessons and progress at your own pace.
        </p>
      </div>
    </section>
  );
}
