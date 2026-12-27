import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function VenturesClosing() {
  return (
    <section className="ventures-closing" aria-labelledby="ventures-closing-title">
      <div className="ventures-closing__inner page-container">
        <p className="section-eyebrow">The next opportunity</p>
        <h2 id="ventures-closing-title">Have an Opportunity <span>Worth Building?</span></h2>
        <div className="ventures-closing__actions">
          <Link className="ventures-closing__primary" href="/contact">
            Start a Conversation
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <Link className="ventures-closing__secondary" href="/about">
            Learn About Us
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
