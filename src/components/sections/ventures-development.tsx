import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ventures } from "@/content/ventures";

export function VenturesDevelopment() {
  const venture = ventures.find((item) => item.status === "in-development");
  if (!venture) return null;

  return (
    <section className="ventures-development" aria-labelledby="development-title">
      <div className="ventures-development__inner page-container">
        <header>
          <p className="section-eyebrow">In development</p>
          <h2 id="development-title">One competitive idea. <span>Still taking shape.</span></h2>
        </header>

        <article>
          <div className="ventures-development__visual">
            {venture.image ? (
              <Image src={venture.image} alt={`${venture.name} development preview`} fill sizes="(max-width: 900px) 92vw, 58vw" />
            ) : null}
            {venture.logo ? (
              <div className="ventures-development__logo">
                <Image src={venture.logo} alt="" fill sizes="76px" />
              </div>
            ) : null}
          </div>
          <div className="ventures-development__copy">
            <div className="ventures-development__status"><i aria-hidden="true" />In Development</div>
            <p>{venture.category}</p>
            <h3>{venture.name}</h3>
            <span>{venture.description}</span>
            <a href={venture.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${venture.name}`}>
              Visit initiative
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
