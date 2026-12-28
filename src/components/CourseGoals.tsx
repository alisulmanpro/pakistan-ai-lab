import { courseGoals } from "@/data/courses";

export function CourseGoals() {
  return (
    <section className="section" aria-labelledby="goals-title">
      <div className="wrap split">
        <div className="split-narrow" data-reveal>
          <h2 id="goals-title">
            Which artificial intelligence course should you choose?
          </h2>
          <p className="muted">
            Start from what you want to do, not from the name of the course.
          </p>
        </div>
        <dl className="split-wide goals" data-reveal>
          {courseGoals.map(({ goal, course }) => (
            <div key={goal}>
              <dt>{goal}</dt>
              <dd>{course}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
