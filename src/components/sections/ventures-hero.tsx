import Image from "next/image";

export function VenturesHero() {
  return (
    <main className="ventures-hero page-container" id="main-content">
      <section className="ventures-hero__copy" aria-labelledby="ventures-title">
        <p className="ventures-hero__eyebrow">Our Ventures</p>
        <h1 id="ventures-title">Ideas Into <span>Businesses.</span></h1>
        <p>
          Undergraduate HUB develops independent ventures around real opportunities, practical needs, and meaningful experiences.
        </p>
      </section>

      <div className="ventures-hero__network" aria-label="Connected Undergraduate HUB portfolio">
        <div className="ventures-hero__hub" aria-label="Undergraduate HUB portfolio" role="img">
          <span className="ventures-hero__hub-logo" aria-hidden="true">
            <Image
              src="/images/brand/White UH Monogram Emblem.png"
              alt=""
              fill
              sizes="110px"
            />
          </span>
          <small>Portfolio</small>
        </div>
        <div className="ventures-hero__node ventures-hero__node--library">
          <Image src="/images/brand/White UH Monogram Emblem.png" alt="Undergraduate HUB Library connected venture" fill sizes="90px" />
        </div>
        <div className="ventures-hero__node ventures-hero__node--journal">
          <Image src="/images/brand/White UH Monogram Emblem.png" alt="Undergraduate HUB Journal connected venture" fill sizes="90px" />
        </div>
        <div className="ventures-hero__node ventures-hero__node--cover">
          <Image src="/images/brand/White UH Monogram Emblem.png" alt="UH Cover Studio connected venture" fill sizes="90px" />
        </div>
        <span className="ventures-hero__line ventures-hero__line--one" aria-hidden="true" />
        <span className="ventures-hero__line ventures-hero__line--two" aria-hidden="true" />
        <span className="ventures-hero__line ventures-hero__line--three" aria-hidden="true" />
      </div>
    </main>
  );
}
