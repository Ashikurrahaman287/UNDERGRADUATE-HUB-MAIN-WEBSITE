import Image from "next/image";
import { ecosystemPartners } from "@/content/ecosystem";

export function EcosystemPageHero() {
  return (
    <main className="ecosystem-page-hero page-container" id="main-content">
      <section className="ecosystem-page-hero__copy" aria-labelledby="ecosystem-page-title">
        <p className="ecosystem-page-hero__eyebrow">Our Ecosystem</p>
        <h1 id="ecosystem-page-title">
          Independent by Identity.<br />
          <span>Connected by Vision.</span>
        </h1>
        <p>
          Independent organizations contribute technology, research, and investment support to a connected ecosystem of ventures.
        </p>
      </section>

      <div className="ecosystem-page-hero__network" aria-label="Three complementary ecosystem capabilities">
        <div className="ecosystem-page-hero__center">UH</div>
        {ecosystemPartners.map((partner, index) => (
          <article
            className={`ecosystem-page-hero__node ecosystem-page-hero__node--${index + 1}`}
            key={partner.id}
          >
            {partner.logo ? <div className="ecosystem-page-hero__logo"><Image src={partner.logo} alt={`${partner.name} logo`} fill sizes="72px" /></div> : null}
            <p>{partner.shortName}</p>
          </article>
        ))}
        <span className="ecosystem-page-hero__orbit ecosystem-page-hero__orbit--one" aria-hidden="true" />
        <span className="ecosystem-page-hero__orbit ecosystem-page-hero__orbit--two" aria-hidden="true" />
      </div>
    </main>
  );
}
