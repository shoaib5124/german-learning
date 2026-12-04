
import { journey } from "./Data";

type Tone = "primary" | "accent";

const dot: Record<Tone, string> = {
  primary: "border-brand-primary text-brand-primary",
  accent: "border-brand-accent text-brand-accent",
};

const line: Record<Tone, string> = {
  primary: "bg-brand-primary/40",
  accent: "bg-brand-accent/40",
};

export default function LearningJourney() {
  return (
    <section
      aria-labelledby="journey-heading"
      className="border-y border-brand-secondary/30 bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2
          id="journey-heading"
          className="max-w-2xl font-serif text-3xl leading-tight text-brand-ink sm:text-4xl lg:text-5xl"
        >
          A clear path from beginner to A1
        </h2>

        {/* Mobile/tablet: vertical. Desktop: horizontal. */}
        <ol className="mt-14 grid gap-0 lg:grid-cols-5 lg:gap-6">
          {journey.map((step, i) => {
            const last = i === journey.length - 1;

            return (
              <li
                key={step.title}
                className="relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0"
              >
                {/* Connector */}
                {!last && (
                  <span
                    aria-hidden
                    className={`absolute left-[1.45rem] top-12 h-[calc(100%-2.5rem)] w-px lg:left-14 lg:top-[1.45rem] lg:h-px lg:w-[calc(100%-3.5rem)] ${line[step.tone]}`}
                  />
                )}

                <span
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-brand-bg font-serif text-lg ${dot[step.tone]}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="lg:mt-6">
                  <h3 className="font-serif text-xl text-brand-ink">
                    {step.title}
                  </h3>

                  <p className="mt-2 max-w-xs text-[0.95rem] leading-relaxed text-brand-ink/70">
                    {step.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
