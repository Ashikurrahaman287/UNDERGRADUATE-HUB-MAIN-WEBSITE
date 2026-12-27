import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroVentureNetwork } from "@/components/sections/hero-venture-network";

export function HomepageHero() {
  return (
    <main className="homepage-hero page-container" id="main-content">
      <section aria-labelledby="home-title" className="homepage-hero__copy">
        <p className="homepage-hero__eyebrow">Independent venture group</p>
        <h1 id="home-title">
          <span>Building What</span>
          <span>
            Comes <em>Next.</em>
          </span>
        </h1>
        <p className="homepage-hero__description">
          An independent venture group building businesses, platforms and
          experiences for the next generation.
        </p>
        <p className="homepage-hero__philosophy">
          Ideas into Businesses. Opportunities into Impact.
        </p>
        <div className="homepage-hero__actions">
          <Link className="homepage-hero__primary" href="/ventures">
            Explore Our Ventures
            <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
          </Link>
          <Link className="homepage-hero__secondary" href="/about">
            Discover Our Story
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
          </Link>
        </div>
      </section>
      <div className="homepage-hero__visual">
        <HeroVentureNetwork />
      </div>
    </main>
  );
}
