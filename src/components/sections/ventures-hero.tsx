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
        <div className="ventures-hero__hub">
          <span>UH</span>
          <small>Portfolio</small>
        </div>
        <div className="ventures-hero__node ventures-hero__node--library">
          <Image src="/Ventures/Library/Logo.png" alt="Undergraduate HUB Library" fill sizes="90px" />
        </div>
        <div className="ventures-hero__node ventures-hero__node--journal">
          <Image src="/Ventures/Journal/Logo.png" alt="Undergraduate HUB Journal" fill sizes="90px" />
        </div>
        <div className="ventures-hero__node ventures-hero__node--cover">
          <Image src="/Ventures/Cover-Studio/Logo.png" alt="UH Cover Studio" fill sizes="90px" />
        </div>
        <span className="ventures-hero__line ventures-hero__line--one" aria-hidden="true" />
        <span className="ventures-hero__line ventures-hero__line--two" aria-hidden="true" />
        <span className="ventures-hero__line ventures-hero__line--three" aria-hidden="true" />
      </div>
    </main>
  );
}
