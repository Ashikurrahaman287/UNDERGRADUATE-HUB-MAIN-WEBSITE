import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutClosing() {
  return (
    <section className="about-closing" aria-labelledby="about-closing-title">
      <div className="about-closing__geometry" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="about-closing__inner page-container">
        <p className="section-eyebrow">Start a conversation</p>
        <h2 id="about-closing-title">
          Have an Opportunity<br />
          <span>Worth Building?</span>
        </h2>
        <p>
          We are interested in ideas, collaborations, and opportunities that can create meaningful value.
        </p>
        <div className="about-closing__actions">
          <Link className="about-closing__primary" href="/contact">
            Contact Us
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <Link className="about-closing__secondary" href="/ventures">
            Explore Our Ventures
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
