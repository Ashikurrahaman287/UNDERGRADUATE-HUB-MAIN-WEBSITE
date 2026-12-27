import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function InsightsClosing() {
  return (
    <section className="insights-closing" aria-labelledby="insights-closing-title">
      <div className="insights-closing__inner page-container">
        <p className="section-eyebrow">Contribute a perspective</p>
        <h2 id="insights-closing-title">Have an Idea <span>Worth Sharing?</span></h2>
        <p>
          Students, readers, collaborators, and partners may share meaningful perspectives or discuss a contribution through Undergraduate HUB.
        </p>
        <Link className="insights-closing__primary" href="/contact">
          Start a Conversation
          <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </section>
  );
}
