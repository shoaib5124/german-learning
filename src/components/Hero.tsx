"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F6F2]">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT — HERO CONTENT */}
          <div className="max-w-2xl">

            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#D64545]" />

              <span className="text-sm font-medium tracking-wide text-[#596273]">
                Structured German · A1–B2
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="max-w-2xl text-5xl font-bold leading-[1.05] tracking-[-0.035em] text-[#172033] sm:text-6xl lg:text-[4.25rem]">
              Learn German.
              <br />
              <span className="text-[#667085]">
                Speak with confidence.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-7 text-[#596273] sm:text-lg">
              Learn step by step with practical lessons, clear grammar,
              useful vocabulary, and speaking practice — from A1 to B2.
            </p>

            {/* CTA */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              {/* Primary Button */}
              <Link
                href="/master-a1"
                className="group inline-flex items-center justify-center rounded-xl bg-[#172033] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#222D43] hover:shadow-lg"
              >
                Start A1

                <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              {/* Secondary Button */}
              <Link
                href="/learn"
                className="inline-flex items-center justify-center rounded-xl border border-[#DDD9CF] bg-white px-6 py-3.5 text-sm font-semibold text-[#172033] transition-all duration-200 hover:border-[#CFC9BC] hover:bg-[#FDFCF9]"
              >
                Explore A1–B2
              </Link>
            </div>

            {/* Product Characteristics */}
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#737B89]">
              <span className="font-medium text-[#596273]">
                A1–B2
              </span>

              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[#D6A84F]"
              />

              <span>Practical German</span>

              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-[#D6A84F]"
              />

              <span>Learn at your pace</span>
            </div>
          </div>

          {/* RIGHT — RESERVED FOR YOUR IMAGE / VISUAL */}
          <div className="relative flex min-h-[420px] items-center justify-center lg:min-h-[520px]">
            {/* Your image / visual will go here */}
          </div>

        </div>
      </div>
    </section>
  );
}