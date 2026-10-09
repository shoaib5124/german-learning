import { BookOpen, CircleCheck, Layers, Languages } from "lucide-react";
import CourseCard from "./CourseCard";
import { courseAreas } from "./Data";

const icons = {
  lessons: BookOpen,
  exercises: CircleCheck,
  grammar: Layers,
  vocabulary: Languages,
};

export default function CourseAreas() {
  return (
    <section id="curriculum" aria-labelledby="areas-heading" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-20 sm:px-8 lg:py-28">
      <div className="max-w-2xl">
        <h2 id="areas-heading" className="font-serif text-3xl leading-tight text-brand-ink sm:text-4xl lg:text-5xl">
          Everything you need for A1
        </h2>
        <p className="mt-4 text-base leading-relaxed text-brand-ink/70 sm:text-lg">
          Learn German through a balanced combination of structured lessons, practice, grammar, and vocabulary.
        </p>
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
        {courseAreas.map((area) => (
          <li key={area.key} className="flex">
            <div className="w-full">
              <CourseCard {...area} Icon={icons[area.key]} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}