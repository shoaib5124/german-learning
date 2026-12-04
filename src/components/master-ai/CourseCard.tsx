
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Full class strings so Tailwind can detect them at build time.
const tones = {
  primary: {
    icon: "bg-brand-primary text-white",
    border: "group-hover:border-brand-primary/60",
    wash: "bg-brand-primary/[0.06]",
    stat: "text-brand-primary",
    shadow: "group-hover:shadow-[0_2px_4px_rgba(43,43,43,0.04),0_28px_44px_-18px_rgba(116,47,20,0.35)]",
    ring: "focus-visible:outline-brand-primary",
  },
  accent: {
    icon: "bg-brand-accent text-white",
    border: "group-hover:border-brand-accent/60",
    wash: "bg-brand-accent/[0.07]",
    stat: "text-brand-accent",
    shadow: "group-hover:shadow-[0_2px_4px_rgba(43,43,43,0.04),0_28px_44px_-18px_rgba(46,125,111,0.38)]",
    ring: "focus-visible:outline-brand-accent",
  },
  sand: {
    icon: "bg-brand-secondary/35 text-brand-primary",
    border: "group-hover:border-brand-secondary",
    wash: "bg-brand-secondary/20",
    stat: "text-brand-primary",
    shadow: "group-hover:shadow-[0_2px_4px_rgba(43,43,43,0.04),0_28px_44px_-18px_rgba(200,155,123,0.6)]",
    ring: "focus-visible:outline-brand-primary",
  },
  mixed: {
    icon: "bg-brand-primary text-white",
    border: "group-hover:border-brand-accent/60",
    wash: "bg-brand-accent/[0.07]",
    stat: "text-brand-accent",
    shadow: "group-hover:shadow-[0_2px_4px_rgba(43,43,43,0.04),0_28px_44px_-18px_rgba(46,125,111,0.38)]",
    ring: "focus-visible:outline-brand-primary",
  },
};

// Automatically creates a type from the available tone names.
type Tone = keyof typeof tones;

interface CourseCardProps {
  title: string;
  description: string;
  stat: string;
  cta: string;
  href: string;
  tone: Tone;
  Icon: LucideIcon;
}

export default function CourseCard({
  title,
  description,
  stat,
  cta,
  href,
  tone,
  Icon,
}: CourseCardProps) {
  const t = tones[tone];

  return (
    <Link
      href={href}
      className={`group relative block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${t.ring}`}
    >
      <article
        className={`relative flex h-full flex-col overflow-hidden rounded-xl border border-brand-secondary/40 bg-white p-7 shadow-[0_1px_2px_rgba(43,43,43,0.04),0_8px_20px_-14px_rgba(43,43,43,0.18)] transition-all duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 ${t.border} ${t.shadow}`}
      >
        {/* Decorative corner that grows on hover */}
        <span
          aria-hidden
          className={`absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-60 transition-transform duration-300 ease-out group-hover:scale-125 motion-reduce:transition-none ${t.wash}`}
        />

        <div className="relative">
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-lg transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none ${t.icon}`}
          >
            <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden />
          </span>

          {tone === "mixed" && (
            <span
              aria-hidden
              className="absolute left-10 top-10 h-4 w-4 rounded-full border-2 border-white bg-brand-accent"
            />
          )}
        </div>

        <h3 className="relative mt-7 font-serif text-2xl text-brand-ink">
          {title}
        </h3>

        <p className="relative mt-3 flex-1 text-[0.95rem] leading-relaxed text-brand-ink/70">
          {description}
        </p>

        <div className="relative mt-7 border-t border-brand-secondary/30 pt-5">
          <p className={`text-sm font-medium ${t.stat}`}>
            {stat}
          </p>

          <span className="mt-3 inline-flex min-h-6 items-center gap-1.5 text-sm font-medium text-brand-ink">
            {cta}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none"
              aria-hidden
            />
          </span>
        </div>
      </article>
    </Link>
  );
}
