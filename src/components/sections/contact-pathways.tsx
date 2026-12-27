import { inquiryPathways } from "@/content/contact";

export function ContactPathways() {
  return (
    <section className="contact-pathways" aria-labelledby="contact-pathways-title">
      <div className="contact-pathways__inner page-container">
        <header>
          <p className="section-eyebrow">Inquiry pathways</p>
          <h2 id="contact-pathways-title">Choose a clear starting point.</h2>
        </header>
        <div className="contact-pathways__list">
          {inquiryPathways.map((pathway) => (
            <article key={pathway.index}>
              <span aria-hidden="true">{pathway.index}</span>
              <h3>{pathway.title}</h3>
              <p>{pathway.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
