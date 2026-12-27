import { ventures } from "@/content/ventures";

export function VenturesUpcoming() {
  const upcoming = ventures.filter((venture) => venture.status === "upcoming");

  return (
    <section className="ventures-upcoming" aria-labelledby="upcoming-title">
      <div className="ventures-upcoming__inner page-container">
        <header>
          <p className="section-eyebrow">Upcoming ventures</p>
          <h2 id="upcoming-title">What&apos;s Coming <span>Next.</span></h2>
        </header>

        <div className="ventures-upcoming__list">
          {upcoming.map((venture, index) => (
            <article key={venture.id}>
              <div className="ventures-upcoming__meta">
                <span>{String(index + 5).padStart(2, "0")}</span>
                <span>Planned — 2027</span>
              </div>
              <p>{venture.category}</p>
              <h3>{venture.name}</h3>
              <span>{venture.description}</span>
              <div className="ventures-upcoming__mark" aria-hidden="true"><i /><i /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
