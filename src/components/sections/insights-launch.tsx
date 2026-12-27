export function InsightsLaunch() {
  return (
    <section className="insights-launch" aria-labelledby="insights-launch-title">
      <div className="insights-launch__inner page-container">
        <header>
          <p className="section-eyebrow">Editorial launch</p>
          <h2 id="insights-launch-title">The First Edition <span>Is Taking Shape.</span></h2>
        </header>

        <article>
          <div className="insights-launch__index" aria-hidden="true">
            <span>01</span>
            <small>Publication status</small>
          </div>
          <div className="insights-launch__copy">
            <p className="insights-launch__status">In Development</p>
            <h3>Verified perspectives will be published here.</h3>
            <p>
              The Undergraduate HUB editorial publication is being developed with a focus on accurate company updates, venture perspectives, entrepreneurship, technology, and ecosystem learning.
            </p>
            <p>
              Until verified articles or announcements are ready, this section remains an intentional launch state rather than a collection of fabricated previews.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
