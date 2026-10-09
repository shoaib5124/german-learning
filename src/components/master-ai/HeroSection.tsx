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
  },
  {
    title: "Exercises",
    description:
      "Practice what you learn with interactive exercises.",
    icon: Dumbbell,
    href: "/a1/exercises",
    button: "Practice now",
  },
  {
    title: "Vocabulary",
    description:
      "Learn essential words and phrases for everyday German.",
    icon: Languages,
    href: "/a1/vocabulary",
    button: "Learn vocabulary",
  },
  {
    title: "Grammar",
    description:
      "Understand the essential grammar you need for A1.",
    icon: SpellCheck,
    href: "/a1/grammar",
    button: "Study grammar",
  },
];

export default function A1CourseHero() {
  return (
    <section className="relative overflow-hidden bg-bg text-text">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">

        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center">

          {/* Small label */}
          <div className="mb-5 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />

            <span className="text-sm font-medium text-text/60">
              German A1 · Beginner
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
            Start learning German
            <span className="block text-primary">
              from the very beginning.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-text/65 sm:text-lg">
            Build your German foundation with practical lessons,
            essential vocabulary, clear grammar, and plenty of practice.
          </p>
        </div>

        {/* Section heading */}
        <div className="mt-16 mb-7">
          <h2 className="text-2xl font-bold text-text">
            Choose how you want to learn
          </h2>

          <p className="mt-2 text-sm text-text/55">
            Everything you need to build your A1 foundation.
          </p>
        </div>

        {/* Learning cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {learningItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="
                  group flex min-h-[270px] flex-col
                  rounded-2xl
                  border border-text/10
                  bg-secondary
                  p-6

                  transition-all duration-300

                  hover:-translate-y-1
                  hover:border-primary/30
                  hover:shadow-lg
                "
              >

                {/* Icon */}
                <div
                  className="
                    flex h-11 w-11 items-center justify-center
                    rounded-xl
                    bg-primary
                    text-white
                    transition-transform duration-300
                    group-hover:-translate-y-0.5
                  "
                >
                  <Icon className="h-5 w-5" />
                </div>

                {/* Content */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-text">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-text/65">
                    {item.description}
                  </p>
                </div>

                {/* CTA */}
                <div
                  className="
                    mt-auto pt-6
                    inline-flex items-center gap-2
                    text-sm font-semibold text-primary
                    transition-all duration-300
                    group-hover:gap-3
                  "
                >
                  {item.button}

                  <ArrowRight
                    className="
                      h-4 w-4
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}