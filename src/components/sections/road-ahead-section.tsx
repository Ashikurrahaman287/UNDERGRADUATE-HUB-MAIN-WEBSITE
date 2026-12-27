import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { futureInitiatives } from "@/content/future";

export function RoadAheadSection() {
  return (
    <section className="road-ahead-section" aria-labelledby="road-ahead-title">
      <div className="road-ahead-section__inner page-container">
        <header className="road-ahead-section__header">
          <p className="section-eyebrow">The road ahead</p>
          <h2 id="road-ahead-title">
            The next chapter is<br />
            <span>already taking shape.</span>
          </h2>
          <p>
            We are exploring new ways to create practical opportunities,
            useful services, and meaningful experiences for the next generation.
          </p>
        </header>

        <div className="road-ahead-section__initiatives">
          {futureInitiatives.map((initiative, index) => (
            <article key={initiative.id}>
              <div className="road-ahead-section__meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>Planned 2027</span>
              </div>
              <p>{initiative.category}</p>
              <h3>{initiative.name}</h3>
              <span>{initiative.description}</span>
            </article>
          ))}
        </div>

        <div className="road-ahead-section__closing">
          <p>Have an idea that could become the next chapter?</p>
          <Link href="/contact">
            Get in touch
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
