import "./Cards.css";

export default function Cards() {
  return (
    <section className="products">
      <h2 className="products-title">Our products</h2>

      <div className="products-cards">
        {/* Card 1 */}
        <div className="card card-primary">
          <p className="card-subtitle">Run safely.</p>
          <h3 className="card-title">Apura IaaS.</h3>

          <p className="card-desc">
            Apura IaaS is our service allowing customers to develop applications
            on our secured data ownership focused platform.
          </p>

          <button className="btn btn-light">
            Read more →
          </button>

          <button className="btn btn-dark">
            Book a demo
          </button>
        </div>

        {/* Card 2 */}
        <div className="card card-muted">
          <p className="card-subtitle muted">Work privately.</p>
          <h3 className="card-title">Apura Workspace.</h3>

          <p className="card-desc">
            Apura Workspace is our alternative for Google Workspace or Microsoft
            Teams. Giving the tools to effectively communicate with your
            organization without compromising on security and privacy.
          </p>

          <button className="btn btn-muted">
            Read more →
          </button>
        </div>

        {/* Card 3 */}
        <div className="card card-muted">
          <p className="card-subtitle muted">Share confidently.</p>
          <h3 className="card-title">Apura Socials.</h3>

          <p className="card-desc">
            Is our introduction of social media applications that are essential
            to us these days.
          </p>

          <button className="btn btn-muted">
            Read more →
          </button>
        </div>
      </div>
    </section>
  );
}
