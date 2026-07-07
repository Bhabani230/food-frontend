import "./WelcomSection.css";


import dining from "../assets/wsp1.jpg";
import bread from "../assets/wsp2.jpg";
import wine from "../assets/wsp3.jpg";

const WelcomeSection = () => {
  return (
    <section className="welcome-section">
      <div className="content">
        <span className="welcome-text">WELCOME TO</span>

        <h1>FOODIES CENTER</h1>

        <p>
          An intimate culinary journey where tradition meets modern artistry,
          crafted with passion and seasonal ingredients.
        </p>

        <div className="image-container">
          <div className="arch-image">
            <img src={dining} alt="Dining" />
          </div>

          <div className="arch-image">
            <img src={bread} alt="Bread" />
          </div>

          <div className="arch-image">
            <img src={wine} alt="Wine" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;