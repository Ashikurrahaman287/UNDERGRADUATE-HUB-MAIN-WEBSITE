import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ecosystemPartners } from "@/content/ecosystem";

export function EcosystemSection() {
  return (
    <section className="ecosystem-section" aria-labelledby="ecosystem-title">
      <div className="ecosystem-section__inner page-container">
        <header className="ecosystem-section__header">
          <p className="section-eyebrow">Our ecosystem</p>
          <h2 id="ecosystem-title">
            Independent by identity.<br />
            <span>Connected by vision.</span>
          </h2>
          <p>
            An ecosystem of independent organizations bringing together
            technology, research, and investment to turn opportunities into
            meaningful ventures.
          </p>
        </header>

        <div className="ecosystem-constellation">
          <div className="ecosystem-constellation__center" aria-label="Undergraduate HUB" role="img">
            <span className="ecosystem-constellation__logo" aria-hidden="true">
              <Image
                src="/images/brand/White UH Monogram Emblem.png"
                alt=""
                fill
                sizes="(max-width: 900px) 120px, 180px"
                priority={false}
              />
            </span>
          </div>

          <div className="ecosystem-constellation__partners">
            {ecosystemPartners.map((partner, index) => (
              <article
                className="ecosystem-partner"
                data-index={index + 1}
                key={partner.id}
              >
                <div className="ecosystem-partner__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </div>
                {partner.logo ? (
                  <div className="ecosystem-partner__logo">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      fill
                      sizes="52px"
                    />
                  </div>
                ) : null}
                <div className="ecosystem-partner__copy">
                  <p>{partner.role}</p>
                  <h3>{partner.name}</h3>
                  <span>{partner.description}</span>
                </div>
                <a
                  aria-label={`Visit ${partner.name}`}
                  href={partner.website}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Visit organization
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>

        <p className="ecosystem-section__relationship">
          Independent organizations collaborating within one venture ecosystem.
        </p>
      </div>
    </section>
  );
}
