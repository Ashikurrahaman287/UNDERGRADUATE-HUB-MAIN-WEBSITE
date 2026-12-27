import { aboutCompanyFacts, aboutFounders } from "@/content/about";

export function AboutFounders() {
  return (
    <section className="about-founders" aria-labelledby="about-founders-title">
      <div className="about-founders__inner page-container">
        <header className="about-founders__header">
          <p className="section-eyebrow">Leadership</p>
          <h2 id="about-founders-title">
            The People Behind<br />
            <span>Undergraduate HUB.</span>
          </h2>
        </header>

        <div className="about-founders__people">
          {aboutFounders.map((founder, index) => (
            <article key={founder.name}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{founder.name}</h3>
                <p>{founder.title}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="about-company-facts" aria-label="Company information">
          {aboutCompanyFacts.map(([field, information]) => (
            <dl key={field}>
              <dt>{field}</dt>
              <dd>{information}</dd>
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}
