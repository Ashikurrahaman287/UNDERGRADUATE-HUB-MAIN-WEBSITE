export function EcosystemModel() {
  const contributions = [
    {
      number: "01",
      name: "Investment & Backing",
      partner: "AGT VENTURE",
      copy: "Supports investment and maintains investments while providing funding support.",
    },
    {
      number: "02",
      name: "Research & Innovation",
      partner: "SAGA LAB",
      copy: "Explores emerging technologies and develops ideas into products, tools, and solutions.",
    },
    {
      number: "03",
      name: "Technology & Development",
      partner: "SPUDBLOCKS",
      copy: "Provides technology and development capabilities for digital platforms and products.",
    },
  ];

  return (
    <section className="ecosystem-model" aria-labelledby="ecosystem-model-title">
      <div className="ecosystem-model__inner page-container">
        <header>
          <p className="section-eyebrow">How the ecosystem works</p>
          <h2 id="ecosystem-model-title">A Connected Model for <span>Building Ventures.</span></h2>
          <p>These complementary capabilities come together through collaboration, not a claimed corporate-control structure.</p>
        </header>

        <div className="ecosystem-model__list">
          {contributions.map((item) => (
            <article key={item.partner}>
              <span>{item.number}</span>
              <p>{item.partner}</p>
              <h3>{item.name}</h3>
              <div>{item.copy}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
