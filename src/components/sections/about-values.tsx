import { aboutValues } from "@/content/about";

export function AboutValues() {
  return (
    <section className="about-values" aria-labelledby="about-values-title">
      <div className="about-values__inner page-container">
        <header className="about-values__header">
          <p className="section-eyebrow">Our values</p>
          <h2 id="about-values-title">Principles for <span>every next step.</span></h2>
        </header>

        <div className="about-values__list">
          {aboutValues.map((value, index) => (
            <article key={value.title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{value.title}</h3>
              <p>{value.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
