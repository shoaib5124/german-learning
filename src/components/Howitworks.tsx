const steps = [
  {
    title: "Start Learning A1",
    body: "Jump straight into beginner German. No signup required.",
  },
  {
    title: "Practice & Progress",
    body: "Spaced repetition keeps words in your memory. Every session is tracked.",
  },
  {
    title: "Sign In for Insights",
    body: "Create a free account to unlock your personal dashboard and weakness detection.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section" aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="heading center">
          How it works
        </h2>
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.title} className="step">
              <span className="badge" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}