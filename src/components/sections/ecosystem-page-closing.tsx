import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function EcosystemPageClosing() {
  return (
    <section className="ecosystem-page-closing" aria-labelledby="ecosystem-closing-title">
      <div className="ecosystem-page-closing__inner page-container">
        <p className="section-eyebrow">Build together</p>
        <h2 id="ecosystem-closing-title">Build Something <span>Meaningful With Us.</span></h2>
        <div className="ecosystem-page-closing__actions">
          <Link className="ecosystem-page-closing__primary" href="/contact">
            Start a Conversation
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <Link className="ecosystem-page-closing__secondary" href="/ventures">
            Explore Our Ventures
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
