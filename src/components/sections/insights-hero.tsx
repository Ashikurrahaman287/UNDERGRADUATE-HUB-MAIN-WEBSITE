import Image from "next/image";

export function InsightsHero() {
  return (
    <main className="insights-hero page-container" id="main-content">
      <section className="insights-hero__copy" aria-labelledby="insights-title">
        <p className="insights-hero__eyebrow">Insights & Updates</p>
        <h1 id="insights-title">
          Ideas Worth Exploring.<br />
          <span>Perspectives Worth Sharing.</span>
        </h1>
        <p>
          Undergraduate HUB shares perspectives, developments, ideas, and stories from its ventures and wider ecosystem.
        </p>
      </section>

      <div className="insights-hero__visual" aria-label="Undergraduate HUB editorial platform">
        <div className="insights-hero__issue">
          <span>UH</span>
          <small>Insights</small>
        </div>
        <div className="insights-hero__mark">
          <Image src="/images/brand/White UH Monogram Emblem.png" alt="Undergraduate HUB monogram" fill sizes="(max-width: 900px) 180px, 260px" />
        </div>
        <span className="insights-hero__rule insights-hero__rule--one" aria-hidden="true" />
        <span className="insights-hero__rule insights-hero__rule--two" aria-hidden="true" />
      </div>
    </main>
  );
}
