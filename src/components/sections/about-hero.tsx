import Image from "next/image";

export function AboutHero() {
  return (
    <main className="about-hero page-container" id="main-content">
      <section className="about-hero__copy" aria-labelledby="about-title">
        <p className="about-hero__eyebrow">About Undergraduate HUB</p>
        <h1 id="about-title">
          Building Ventures<br />
          <span>With Purpose.</span>
        </h1>
        <p className="about-hero__lead">
          Undergraduate HUB is an independent venture group founded in 2026 and headquartered in Dhaka, Bangladesh.
        </p>
        <p className="about-hero__body">
          We build and operate ventures across different industries, bringing together ideas, technology, research, and execution to create useful products, platforms, and experiences.
        </p>
      </section>

      <div className="about-hero__visual" aria-label="Undergraduate HUB venture network">
        <div className="about-hero__mark">
          <Image
            src="/images/brand/White UH Monogram Emblem.png"
            alt="Undergraduate HUB monogram"
            fill
            sizes="(max-width: 900px) 120px, 220px"
          />
        </div>
        <div className="about-hero__preview about-hero__preview--library">
          <Image
            src="/Ventures/Library/library.undergraduatehub.com-2026-12-27-1245.webp"
            alt="Undergraduate HUB Library preview"
            fill
            sizes="(max-width: 900px) 42vw, 280px"
          />
        </div>
        <div className="about-hero__preview about-hero__preview--journal">
          <Image
            src="/Ventures/Journal/journal.undergraduatehub.com-2026-12-27-1246.webp"
            alt="Undergraduate HUB Journal preview"
            fill
            sizes="(max-width: 900px) 42vw, 280px"
          />
        </div>
        <div className="about-hero__orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </main>
  );
}
