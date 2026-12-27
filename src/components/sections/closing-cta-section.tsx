import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ClosingCtaSection() {
  return (
    <section className="closing-cta" aria-labelledby="closing-cta-title">
      <div className="closing-cta__geometry" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="closing-cta__inner page-container">
        <p className="section-eyebrow">Start a conversation</p>
        <h2 id="closing-cta-title">
          Have an opportunity<br />
          <span>worth building?</span>
        </h2>
        <p>
          We are interested in ideas, collaborations, and opportunities that
          can create meaningful value. Let&apos;s start a conversation.
        </p>
        <div className="closing-cta__actions">
          <Link className="closing-cta__primary" href="/contact">
            Explore a Conversation
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <Link className="closing-cta__secondary" href="/ventures">
            Explore Our Ventures
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
