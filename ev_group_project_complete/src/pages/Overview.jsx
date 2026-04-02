export default function Overview() {
  return (
    <>
      <section className="hero-cover">
        <div className="hero-cover__overlay">
          <p className="hero-cover__eyebrow">Annual Infrastructure Monograph 2024</p>
          <h1 className="hero-cover__title">
            The Civic
            <br />
            Pulse
          </h1>
          <p className="hero-cover__desc">
            An analytical deep-dive into the electrification of urban corridors
            and the resilience of public charging infrastructure.
          </p>
        </div>
      </section>

      <section className="content-section overview-intro">
        <div className="overview-intro__left">
          <h2>Forward-Looking Analysis.</h2>
        </div>
        <div className="overview-intro__right">
          <p>
            This project evaluates the growth of EV charging infrastructure,
            the adequacy of supply relative to likely local demand, and an
            interactive neighbourhood tool for public-facing exploration.
          </p>

          <div className="metric-card metric-card--highlight">
            <p className="metric-card__label">Core Metric</p>
            <h3 className="metric-card__value">14.2% YoY</h3>
            <p className="metric-card__note">
              Example placeholder metric. Replace this with your own summary value.
            </p>
          </div>
        </div>
      </section>

      <section className="card-grid">
        <article className="story-card">
          <div>
            <h3>Growth & Expansion</h3>
            <p>
              Trace how the public charging network has expanded over time.
            </p>
          </div>
          <span>Review dataset →</span>
        </article>

        <article className="story-card">
          <div>
            <h3>Grid Adequacy</h3>
            <p>
              Compare local charger provision with likely EV-related demand.
            </p>
          </div>
          <span>Load metrics →</span>
        </article>

        <article className="story-card story-card--dark">
          <div>
            <h3>Interactive Tool</h3>
            <p>
              Explore your neighbourhood and inspect local accessibility patterns.
            </p>
          </div>
          <span>Launch explorer →</span>
        </article>
      </section>

      <section className="quote-block">
        <blockquote>
          “The transition to electric infrastructure is not merely a change in
          fuel, but a re-engineering of the civic pact.”
        </blockquote>
      </section>
    </>
  )
}