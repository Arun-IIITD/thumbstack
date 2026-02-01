import europeImg from "../../assets/eur.png";
import "./AboutEurope.css";

export default function AboutEurope() {
  return (
    <section className="about-wrapper">
      <div className="about-card">

        {/* LEFT */}
        <div className="about-left">
          <span className="about-tag">About us</span>

          <h3 className="about-title">
            By Europeans,<br />
            for Europeans
          </h3>

          <p className="about-desc">
            Our vision is to empower governments,<br />
            organizations and individuals with control<br />
            and independence in the online realm.
          </p>

          <button className="about-btn">
            Read more about us →
          </button>
        </div>

        {/* RIGHT */}
        <div className="about-right">
          {/* Image */}
          <img
            src={europeImg}
            alt="Europe map"
            className="europe-img"
          />

          {/* SVG Overlay */}
          <svg
            viewBox="0 0 800 600"
            className="europe-svg"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Europe silhouette */}
            <path
              d="
                M180 90
                L260 70
                L340 80
                L390 120
                L440 110
                L490 150
                L520 200
                L500 260
                L460 300
                L430 340
                L380 360
                L330 350
                L300 320
                L260 300
                L230 260
                L200 220
                L170 180
                L150 140
                Z

                M360 380
                L390 400
                L420 390
                L410 420
                L380 430
                Z
              "
              fill="rgba(59,59,59,0.8)"
            />

            {/* EU stars */}
            {Array.from({ length: 12 }).map((_, i) => {
              const cx = 390;
              const cy = 220;
              const r = 200;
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
                  className="star"
                >
                  ★
                </text>
              );
            })}
          </svg>
        </div>

      </div>
    </section>
  );
}
