import "./Herosection.css";
import { Link } from "react-router-dom";


export default function HeroSection() {
  return (
    <section className="hero-div">
      <div className="hero-content">
        <h1 className="Hero-heading">Delicious Food, <br />Delivered Fresh</h1>
          <p className="hero-para">Savor mouthwatering dishes crafted with the finest ingredients and served with exceptional care. Experience flavors that keep you coming back for more.</p>

        <div className="hero-buttons">
          <Link to="/booktable" className="btn primary" style={{ textDecoration: 'none' }}>
            Book A Table
          </Link>
          <Link to="/ourmenu" className="btn" style={{ textDecoration: 'none' }}>
            Explore Menu
          </Link>
        </div>

      </div>
    </section>
  );
}



