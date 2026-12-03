import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F1]">
      {/* Same container width and padding as Header */}
      <div className="mx-auto grid min-h-[calc(100vh-72px)] w-full max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 sm:py-16 md:py-20 lg:grid-cols-2 lg:gap-6 lg:px-8 lg:py-20">

        {/* Left Content */}
        <div className="relative z-10 min-w-0 w-full max-w-3xl">

          {/* Eyebrow */}
          <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-[#F4B400] bg-[#FFFCF6] px-3 py-2 sm:gap-3 sm:px-5 sm:py-2.5">
            <span className="text-lg">🇩🇪</span>
            <span className="text-xs font-semibold tracking-wide text-[#242424] sm:text-sm">
              Structured German Learning · A1–B2
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#191D20] sm:text-5xl md:text-6xl lg:text-6xl xl:text-[72px]">
            Learn German.
            <span className="block text-[#D92724]">
              Speak with confidence.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-7 text-[#414141] sm:mt-8 sm:text-lg sm:leading-8">
            Build your German skills step by step with clear lessons,
            practical examples, and easy-to-follow explanations.
            Start learning at your own pace.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Link
              href="/master-a1"
              className="inline-flex min-h-[56px] w-full items-center justify-center rounded-xl bg-[#191D20] px-7 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#D92724] sm:w-auto sm:px-8 sm:text-base"
            >
              Start Learning A1
              <span className="ml-3 text-xl">→</span>
            </Link>

            <Link
              href="/master-a1"
              className="inline-flex min-h-[56px] w-full items-center justify-center rounded-xl border-2 border-[#252525] bg-transparent px-7 py-4 text-sm font-semibold text-[#191D20] transition-all duration-300 hover:-translate-y-1 hover:border-[#D92724] hover:text-[#D92724] sm:w-auto sm:px-8 sm:text-base"
            >
              Explore Lessons
            </Link>
          </div>

          {/* Learning Benefits */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-5 border-t border-[#E9DCCB] pt-7 sm:mt-14 sm:gap-x-7 sm:pt-8">

            <div>
              <p className="text-lg font-bold text-[#D92724]">A1–B2</p>
              <p className="text-sm text-[#414141]">
                Learning Levels
              </p>
            </div>

            <div className="hidden h-10 w-px bg-[#D8CBB9] sm:block" />

            <div>
              <p className="text-lg font-bold text-[#191D20]">
                Practical
              </p>
              <p className="text-sm text-[#414141]">
                Everyday German
              </p>
            </div>

            <div className="hidden h-10 w-px bg-[#D8CBB9] sm:block" />

            <div>
              <p className="text-lg font-bold text-[#191D20]">
                Self-paced
              </p>
              <p className="text-sm text-[#414141]">
                Learn at Your Speed
              </p>
            </div>

          </div>
        </div>

        {/* Right Side - Hero Illustration */}
        <div className="relative mx-auto mt-2 w-full min-w-0 max-w-[600px] lg:mt-0 lg:max-w-none">
          <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[5/4]">
            <Image
              src="/images/daily-deutsch-hero.png"
              alt="German learning illustration featuring the Brandenburg Gate, German flag, vocabulary books, and an open book"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-[75%_center] lg:object-[80%_center]"
            />
          </div>
        </div>

      </div>
    </section>
  );
}


