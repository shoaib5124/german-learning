import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { progress } from "./Data";

export default function ContinueLearning() {
  const pct = progress.currentLessonPercent;
  return (
    <section aria-labelledby="continue-heading" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="relative overflow-hidden rounded-2xl border border-brand-secondary/40 bg-white p-7 shadow-[0_1px_2px_rgba(43,43,43,0.04),0_24px_48px_-24px_rgba(116,47,20,0.25)] sm:p-10 lg:p-14">
        <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-brand-primary" />
        <span aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-secondary/15" />

        <div className="relative grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="continue-heading" className="font-serif text-3xl leading-tight text-brand-ink sm:text-4xl">
              Continue your A1 journey
            </h2>
            <p className="mt-6 text-sm text-brand-ink/55">Lesson {progress.current}</p>
            <p className="mt-1 font-serif text-2xl text-brand-ink sm:text-3xl">{progress.currentTitle}</p>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-brand-ink/70">
              You&apos;re making great progress. Keep going!
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-brand-ink/70">Progress</span>
              <span className="font-serif text-3xl text-brand-accent">{pct}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Lesson ${progress.current} progress`}
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-brand-secondary/25"
            >
              <div className="h-full rounded-full bg-brand-accent" style={{ width: `${pct}%` }} />
            </div>
            <Link
              href={`/a1/lessons/${progress.current}`}
              className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-7 text-[0.95rem] font-medium text-white shadow-[0_1px_2px_rgba(116,47,20,0.3),0_8px_20px_-8px_rgba(116,47,20,0.5)] transition-colors duration-200 hover:bg-[#5e2510] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary sm:w-auto"
            >
              Continue Lesson
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}