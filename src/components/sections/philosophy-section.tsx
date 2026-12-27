import { philosophyPrinciples } from "@/content/future";

export function PhilosophySection() {
  return (
    <section className="philosophy-section" aria-labelledby="philosophy-title">
      <div className="philosophy-section__inner page-container">
        <header className="philosophy-section__statement">
          <p className="section-eyebrow">Our philosophy</p>
          <h2 id="philosophy-title">
            We believe in building<br />
            <span>things that matter.</span>
          </h2>
        </header>

        <div className="philosophy-section__principles">
          {philosophyPrinciples.map((principle, index) => (
            <article key={principle.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </article>
          ))}
        </div>

        <p className="philosophy-section__philosophy">
          Ideas into Businesses. Opportunities into Impact.
        </p>
      </div>
    </section>
  );
}
