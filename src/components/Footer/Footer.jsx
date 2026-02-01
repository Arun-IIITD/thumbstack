import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      
      {/* TOP STRIP */}
      <div className="footer-top">
        <p className="footer-top-text">
          Become a supporter and help us on our Journey
        </p>

        <button className="footer-top-btn">
          Read more about how to →
        </button>
      </div>

      {/* BOTTOM STRIP */}
      <div className="footer-bottom">
        <div className="footer-left">
          <h3>Subscribe to our Newsletter</h3>
          <p>
            If you want to follow our progress on developing what Europeans<br/>
            want and need, done by Europeans.
          </p>
        </div>

        <div className="footer-right">
          <input
            type="email"
            placeholder="Enter your email"
          />
          <button>
            Subscribe to our newsletter
          </button>
        </div>
      </div>

    </footer>
  );
}
