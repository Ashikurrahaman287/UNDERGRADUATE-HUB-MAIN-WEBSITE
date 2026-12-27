import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ventures } from "@/content/ventures";

export function VenturesOperating() {
  const operating = ventures.filter((venture) => venture.status === "operating");

  return (
    <section className="ventures-operating" aria-labelledby="operating-title">
      <div className="ventures-operating__inner page-container">
        <header className="ventures-operating__header">
          <p className="section-eyebrow">Operating ventures</p>
          <h2 id="operating-title">Built, available, <span>and growing.</span></h2>
        </header>

        <div className="ventures-operating__list">
          {operating.map((venture, index) => (
            <article className="ventures-feature" data-reverse={index % 2 === 1} key={venture.id}>
              <div className="ventures-feature__visual">
                {venture.image ? (
                  <Image
                    src={venture.image}
                    alt={`${venture.name} platform preview`}
                    fill
                    sizes="(max-width: 900px) 92vw, 52vw"
                  />
                ) : null}
                {venture.logo ? (
                  <div className="ventures-feature__logo">
                    <Image src={venture.logo} alt="" fill sizes="72px" />
                  </div>
                ) : null}
              </div>
              <div className="ventures-feature__copy">
                <div className="ventures-feature__meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span className="ventures-feature__status"><i aria-hidden="true" />Operating</span>
                </div>
                <p className="ventures-feature__category">{venture.category}</p>
                <h3>{venture.name}</h3>
                <p className="ventures-feature__description">{venture.description}</p>
                {venture.facts ? (
                  <ul>
                    {venture.facts.map((fact) => <li key={fact}>{fact}</li>)}
                  </ul>
                ) : null}
                {venture.website ? (
                  <a
                    href={venture.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${venture.name}`}
                  >
                    Visit venture
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
