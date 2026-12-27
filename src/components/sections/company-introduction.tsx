import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CompanyIntroduction() {
  return (
    <section className="company-introduction" aria-labelledby="company-introduction-title">
      <div className="company-introduction__inner page-container">
        <div className="company-introduction__index" aria-hidden="true">
          01
        </div>
        <div className="company-introduction__copy">
          <p className="section-eyebrow">Who we are</p>
          <h2 id="company-introduction-title">
            More than an idea.<br />
            <span>A growing venture ecosystem.</span>
          </h2>
          <p className="company-introduction__lead">
            Undergraduate HUB is an independent venture group building businesses,
            platforms and experiences for the next generation.
          </p>
        </div>
        <div className="company-introduction__detail">
          <p>
            We identify practical opportunities, research and develop useful
            solutions, then build them into ventures that can operate, improve
            and expand over time.
          </p>
          <p>
            Ideas matter when they become execution. Each initiative is developed
            through a shared commitment to purpose, collaboration and long-term
            thinking.
          </p>
          <Link className="section-text-link" href="/about">
            Learn about us
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
