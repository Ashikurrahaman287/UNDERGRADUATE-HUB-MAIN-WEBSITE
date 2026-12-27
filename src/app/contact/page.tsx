import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Undergraduate HUB about business inquiries, partnerships, and venture collaboration.",
  alternates: { canonical: "/contact" },
};

const contactCategories = [
  {
    index: "01",
    title: "Partnerships",
    copy: "Strategic collaboration, ecosystem opportunities, and independent organizational partnerships.",
  },
  {
    index: "02",
    title: "Business opportunities",
    copy: "Meaningful ideas, practical ventures, commercial possibilities, and long-term collaboration.",
  },
  {
    index: "03",
    title: "Venture collaboration",
    copy: "Conversations related to the Undergraduate HUB portfolio and venture-building work.",
  },
  {
    index: "04",
    title: "General inquiries",
    copy: "General questions and communication that do not fit a specific collaboration category.",
  },
];

export default function ContactPage() {
  return (
    <main className="contact-page" id="main-content">
      <section className="contact-page__hero page-container" aria-labelledby="contact-title">
        <header>
          <p className="section-eyebrow">Contact Undergraduate HUB</p>
          <h1 id="contact-title">
            Start a meaningful<br />
            <span>conversation.</span>
          </h1>
        </header>

        <div className="contact-page__intro">
          <p>
            We welcome partnerships, business opportunities, venture
            collaboration, and general inquiries that can create meaningful value.
          </p>
        </div>
      </section>

      <section className="contact-categories page-container" aria-label="Contact categories">
        {contactCategories.map((category) => (
          <article key={category.index}>
            <span>{category.index}</span>
            <h2>{category.title}</h2>
            <p>{category.copy}</p>
          </article>
        ))}
      </section>

      <section className="contact-options page-container" aria-labelledby="contact-options-title">
        <header>
          <p className="section-eyebrow">Contact options</p>
          <h2 id="contact-options-title">Choose the most direct route.</h2>
        </header>

        <div className="contact-options__emails">
          <a href="mailto:support@undergraduatehub.com">
            <Mail aria-hidden="true" size={18} />
            <span>
              <small>Support</small>
              support@undergraduatehub.com
            </span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a href="mailto:info@undergraduatehub.com">
            <Mail aria-hidden="true" size={18} />
            <span>
              <small>General information</small>
              info@undergraduatehub.com
            </span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a href="mailto:ashik@undergraduatehub.com">
            <Mail aria-hidden="true" size={18} />
            <span>
              <small>Co-founder</small>
              ashik@undergraduatehub.com
            </span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
          <a href="mailto:jannat@undergraduatehub.com">
            <Mail aria-hidden="true" size={18} />
            <span>
              <small>Co-founder</small>
              jannat@undergraduatehub.com
            </span>
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>

        <a className="contact-options__phone" href="tel:+8801619617036">
          <Phone aria-hidden="true" size={18} />
          <span>
            <small>Phone</small>
            +880 1619-617036
          </span>
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </section>
    </main>
  );
}
