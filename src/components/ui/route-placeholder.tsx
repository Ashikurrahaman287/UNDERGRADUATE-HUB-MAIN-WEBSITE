type RoutePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function RoutePlaceholder({
  eyebrow,
  title,
  description,
}: RoutePlaceholderProps) {
  return (
    <main className="page-main page-container" id="main-content">
      <section aria-labelledby="page-title" className="route-intro">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title">{title}</h1>
        <p className="route-intro__description">{description}</p>
        <p className="route-intro__status">
          This page scaffold is ready for its dedicated implementation task.
        </p>
      </section>
    </main>
  );
}
