import { approachStages } from "@/content/future";

export function ApproachSection() {
  return (
    <section className="approach-section" aria-labelledby="approach-title">
      <div className="approach-section__inner page-container">
        <header className="approach-section__header">
          <p className="section-eyebrow">How we build</p>
          <h2 id="approach-title">
            From possibility<br />
            <span>to progress.</span>
          </h2>
          <p>
            A practical venture-building process rooted in understanding,
            validation, disciplined execution, and sustained improvement.
          </p>
        </header>

        <div className="approach-timeline">
          {approachStages.map((stage) => (
            <article className="approach-stage" key={stage.number}>
              <span className="approach-stage__number">{stage.number}</span>
              <div>
                <h3>{stage.name}</h3>
                <p>{stage.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
