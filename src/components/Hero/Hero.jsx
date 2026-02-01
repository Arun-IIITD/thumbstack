import "./Hero.css";

export default function Hero() {
  return (
    <>
    

    <section className="hero">
      <h1>By Europeans,for Europeans</h1>

      <h4 style={{color: "black", fontWeight: "light"}}>
      Privacy and security that europeans need, demand and expect. Without giving <br/> 
      other nations control over our data.
      </h4>
     
    </section>



     <section className="features">
      <div className="feature">
        <div className="line"></div>
        <h4>No interference</h4>
        <p>No third-party interference</p>
      </div>

      <div className="feature">
        <div className="line"></div>
        <h4>1st cloud platform</h4>
        <p>To allow data control and ownership</p>
      </div>

      <div className="feature">
        <div className="line"></div>
        <h4>1st cloud infrastructure</h4>
        <p>To provide transparency over your data streams</p>
      </div>

      <div className="feature">
        <div className="line"></div>
        <h4>Dynamic infrastructure</h4>
        <p>Cloud, hybrid, or on-prem form</p>
      </div>
    </section>

    </>


  );
}
