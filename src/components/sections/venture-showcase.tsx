import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ventures } from "@/content/ventures";
import type { VentureStatus } from "@/types/venture";

const statusLabels: Record<VentureStatus, string> = {
  operating: "Operating",
  "in-development": "In Development",
  upcoming: "Upcoming",
};

export function VentureShowcase() {
  return (
    <section className="venture-showcase" aria-labelledby="venture-showcase-title">
      <div className="venture-showcase__inner page-container">
        <header className="venture-showcase__header">
          <div>
            <p className="section-eyebrow">Our portfolio</p>
            <h2 id="venture-showcase-title">
              Different ventures.<br />
              <span>One shared vision.</span>
            </h2>
          </div>
          <p>
            A connected portfolio of platforms and initiatives, with each venture
            presented according to its real stage of development.
          </p>
        </header>

        <div className="venture-showcase__list">
          {ventures.map((venture, index) => (
            <article
              className="venture-showcase__item"
              data-status={venture.status}
              key={venture.id}
            >
              <div className="venture-showcase__number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="venture-showcase__identity">
                <p>{venture.category}</p>
                <h3>{venture.name}</h3>
              </div>
              <p className="venture-showcase__description">
                {venture.description}
              </p>
              {venture.image ? (
                <div className="venture-showcase__visual">
                  <Image
                    src={venture.image}
                    alt={`${venture.name} platform preview`}
                    fill
                    sizes="(max-width: 900px) 48vw, 260px"
                  />
                </div>
              ) : (
                <div className="venture-showcase__visual venture-showcase__visual--planned" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
              <div className="venture-showcase__actions">
                <span className="venture-status">
                  <i aria-hidden="true" />
                  {statusLabels[venture.status]}
                </span>
                {venture.website ? (
                  <a
                    aria-label={`Visit ${venture.name}`}
                    className="venture-showcase__link"
                    href={venture.website}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Visit venture
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                ) : (
                  <span className="venture-showcase__planned">Plan in progress</span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="venture-showcase__footer">
          <p>Seven initiatives. One venture-building direction.</p>
          <Link className="section-text-link" href="/ventures">
            Explore the portfolio
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
