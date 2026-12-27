import { insightTopics } from "@/content/insights";

export function InsightsIntroduction() {
  return (
    <section className="insights-introduction" aria-labelledby="insights-introduction-title">
      <div className="insights-introduction__inner page-container">
        <header>
          <p className="section-eyebrow">Why we publish</p>
          <h2 id="insights-introduction-title">Knowledge grows when <span>experience is shared.</span></h2>
        </header>
        <div className="insights-introduction__copy">
          <p>
            Insights will document the ideas, lessons, and developments that emerge from building ventures and collaborating across a wider ecosystem.
          </p>
          <p>
            The publication is being shaped around useful perspectives, clear thinking, and honest observations rather than promotional noise.
          </p>
        </div>

        <div className="insights-topics" aria-label="Proposed editorial topics">
          {insightTopics.map((topic, index) => (
            <article key={topic}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{topic}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
