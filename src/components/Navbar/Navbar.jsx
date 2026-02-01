import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">APURA</div>

      <div className="nav-links">
        <a href="#">Product ▾</a>
        <a href="#">Road map ▾</a>
        <a href="#">Our mission</a>
        <a href="#">For devs</a>
        <a href="#">Contact us</a>

      </div>

       <div className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
    </nav>
  );
}
