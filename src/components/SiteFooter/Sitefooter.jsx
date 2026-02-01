import "./SiteFooter.css";
import europeImg from "../../assets/eur.png";
import {
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaTwitter
} from "react-icons/fa";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">

        {/* LEFT SIDE */}
        <div className="footer-left">
          <h4 className="footer-logo">APURA CLOUD</h4>

          <div className="footer-columns">
            <div>
              <p className="footer-title">Products</p>
              <ul>
                <li>Apura IaaS</li>
                <li>Apura Workspace</li>
                <li>Apura Socials</li>
              </ul>
            </div>

            <div>
              <p className="footer-title">Roadmap</p>
              <ul>
                <li>Stage 1</li>
                <li>Stage 2</li>
                <li>Stage 3</li>
                <li>Stage 4</li>
                <li>Stage 5</li>
              </ul>
            </div>

            <div>
              <ul>
                <li>Help us on our journey</li>
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="footer-social">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
          </div>

          <p className="footer-copy">
            © 2025 Apura Cloud. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="footer-right">
          {/* Europe image */}
          <img
            src={europeImg}
            alt="Europe map"
            className="europe-img"
          />

          {/* SVG overlay */}
          <svg
            viewBox="0 0 500 400"
            className="footer-map"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Europe silhouette */}
            <path
              d="
                M110 70 L180 60 L250 80 L290 120 L330 115 L360 150
                L350 200 L310 240 L270 260 L230 250
                L200 230 L170 200 L140 160 L120 120 Z
              "
              fill="#333"
            />

            {/* EU stars */}
            {Array.from({ length: 12 }).map((_, i) => {
              const cx = 250;
              const cy = 190;
              const r = 140; // ✅ safe radius
              const angle = (i * 360) / 12;

              const x = cx + r * Math.cos((angle * Math.PI) / 180);
              const y = cy + r * Math.sin((angle * Math.PI) / 180);

              return (
                <text
                  key={i}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="eu-star"
                >
                  ★
                </text>
              );
            })}
          </svg>
        </div>

      </div>
    </footer>
  );
}
