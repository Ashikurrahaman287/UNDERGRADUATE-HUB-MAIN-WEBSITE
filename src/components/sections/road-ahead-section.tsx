import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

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
          <article>
            <div className="road-ahead-section__meta">
              <span>01</span>
              <span>Discover</span>
            </div>
            <p>Opportunity</p>
            <h3>Find the real need.</h3>
            <span>Explore practical problems, useful gaps, and opportunities grounded in real demand.</span>
          </article>
          <article>
            <div className="road-ahead-section__meta">
              <span>02</span>
              <span>Validate</span>
            </div>
            <p>Direction</p>
            <h3>Test the strongest path.</h3>
            <span>Research assumptions and examine feasibility before meaningful resources are committed.</span>
          </article>
          <article>
            <div className="road-ahead-section__meta">
              <span>03</span>
              <span>Develop</span>
            </div>
            <p>Execution</p>
            <h3>Build only what can endure.</h3>
            <span>Turn a validated direction into a disciplined venture with clear operations and purposeful growth.</span>
          </article>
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
