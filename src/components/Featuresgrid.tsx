const features = [
  {
    title: "A1 to B2 Courses",
    body: "Structured lessons from absolute beginner to upper intermediate.",
  },
  {
    title: "Auto Weakness Detection",
    body: "The system spots the words and grammar you keep missing — and helps you fix them.",
  },
  {
    title: "Personal Dashboard",
    body: "Track streaks, accuracy, and vocabulary growth. Sign in to unlock.",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="section" aria-labelledby="features-title">
      <div className="container">
        <h2 id="features-title" className="heading center">
          Built for steady progress
        </h2>
        <div className="cards">
          {features.map((f) => (
            <article key={f.title} className="card">
              <h3 className="card__title">{f.title}</h3>
              <p className="card__body">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}