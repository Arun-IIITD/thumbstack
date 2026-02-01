import "./Ecosystem.css";

export default function Ecosystem() {
  return (
    <section className="ecosystem">
      <div className="cta-row">
        <p className="cta-text">Join the future of data sovereignty</p>

        <div className="cta-input">
          <input type="email" placeholder="Enter your email" />
          <button>Join</button>
        </div>
      </div>

      <hr />

      {/* Main content */}
      <h2>
        APURA is an ecosystem <br/> dedicated to the privacy and <br/> security of their users;<br/>
        completely build from scratch.
      </h2>

      <hr />

      <span className="footer-note">Dynamic infrastructure</span>
    </section>
  );
}
