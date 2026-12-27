import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ecosystemPartners } from "@/content/ecosystem";

export function EcosystemOrganizations() {
  return (
    <section className="ecosystem-organizations" aria-labelledby="ecosystem-organizations-title">
      <div className="ecosystem-organizations__inner page-container">
        <header>
          <p className="section-eyebrow">Independent organizations</p>
          <h2 id="ecosystem-organizations-title">Capabilities with <span>a shared purpose.</span></h2>
        </header>

        <div className="ecosystem-organizations__list">
          {ecosystemPartners.map((partner, index) => (
            <article
              className="ecosystem-organization"
              data-reverse={index === 1}
              key={partner.id}
            >
              <div className="ecosystem-organization__mark">
                {partner.logo ? <Image src={partner.logo} alt={`${partner.name} logo`} fill sizes="(max-width: 900px) 48vw, 180px" /> : null}
              </div>
              <div className="ecosystem-organization__copy">
                <div className="ecosystem-organization__meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{partner.role}</span>
                </div>
                <h3>{partner.name}</h3>
                <p>{partner.description}</p>
                <ul>
                  {partner.contributionAreas.map((area) => <li key={area}>{area}</li>)}
                </ul>
                <a href={partner.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${partner.name}`}>
                  Visit organization
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
