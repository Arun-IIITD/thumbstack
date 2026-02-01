import "./Roadmap.css";

const stages = [
  {
    stage: "Stage 1",
    title: "Cloud infrastructure",
    desc: "",
    status: "active",
    cta: "Book a demo",
  },
  {
    stage: "Stage 2",
    title: "Collaboration",
    desc: "EU alternative to Google Workspace Teams, Meet a.o.",
    status: "highlight",
    cta: "Try it",
    note: "In Pilot",
  },
  {
    stage: "Stage 3",
    title: "Communication",
    desc: "Apura IaaS is our service allowing customers to develop applications on our secured data ownership focused platform.",
    status: "disabled",
    note: "Coming soon",
  },
  {
    stage: "Stage 4",
    title: "Connectivity",
    desc: "EU alternative to LinkedIn, Instagram",
    status: "disabled",
    note: "Coming soon",
  },
  {
    stage: "Stage 5",
    title: "Entertainment",
    desc: "EU alternative to Youtube, Tiktok",
    status: "disabled",
    note: "Coming soon",
  },
];

export default function Stages() {
  return (
    <section className="stages">
      <h1>Our Road to Creating Data<br /> 
      Ownership and Security</h1>
      {stages.map((item, i) => (
        <div
          key={i}
          className={`stage-row ${item.status}`}
        >
          <div className="stage-left">
            <span className="stage-label">{item.stage} </span>
            <h3 >{item.title}</h3>
             
          </div>

          <p className="stage-desc">{item.desc}</p>

          <div className="stage-right">
            {item.cta && (
              <>
              <button className="stage-btn">
                {item.cta} 
              </button>
              <span> →</span>
              </>
            )}
            {!item.cta && <span className="coming">Coming soon</span>}
          </div>
        </div>
      ))}
    </section>
  );
}
