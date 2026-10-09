import { Fraunces, Inter } from "next/font/google";
import HeroSection from "@/components/master-ai/HeroSection";
// import CourseAreas from "@/components/master-ai/CourseAreas";
// import LearningJourney from "@/components/master-ai/LearningJourney";
// import ContinueLearning from "@/components/master-ai/Continuelearning";

// Remove these two blocks if your project already defines --font-serif / --font-sans.
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata = {
  title: "Master A1 — Complete German A1 Course",
  description:
    "Structured lessons, exercises, grammar and vocabulary in one complete German A1 course.",
};

export default function MasterA1Page() {
  return (
    <main className={`${serif.variable} ${sans.variable} min-h-screen overflow-x-hidden bg-brand-bg font-sans text-brand-ink antialiased`}>
      <HeroSection />
      {/* <CourseAreas /> */}
      {/* <LearningJourney /> */}
      {/* <ContinueLearning /> */}
    </main>
  );
}