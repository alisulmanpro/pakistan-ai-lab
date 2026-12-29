const steps = [
  {
    title: "Choose a course",
    text: "Start from your goal. There is a course for complete beginners too.",
  },
  {
    title: "Talk to us",
    text: "Message us on WhatsApp or visit the lab and meet a trainer.",
  },
  {
    title: "Learn by building",
    text: "Attend practical classes, build projects and practise on client work.",
  },
  {
    title: "Get your certificate",
    text: "Every course ends with a certificate.",
  },
];

export function JoinSteps() {
  return (
    <section className="section section-pale" aria-labelledby="steps-title">
      <div className="wrap">
        <h2 id="steps-title">How to join</h2>
        <ol className="steps">
          {steps.map(({ title, text }) => (
            <li key={title} data-reveal>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
