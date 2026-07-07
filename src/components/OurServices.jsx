import "./OurServices.css";

import dineIn from "../assets/osp1.jpg";
import events from "../assets/osp2.jpg";
import catering from "../assets/osp3.jpg";

const OurServices = () => {
  return (
    <section className="services">
      <div className="services-container">
        <h2>Our Services</h2>
        <p className="subtitle">
          Every occasion deserves an extraordinary experience
        </p>

        <div className="service-cards">
          <div className="service-card">
            <img src={dineIn} alt="Dine In" />
            <div className="card-content">
              <h3>Dine-In</h3>
              <p>
                Savour a curated seasonal menu in our elegantly appointed dining
                room, where every detail is designed for your comfort.
              </p>
            </div>
          </div>

          <div className="service-card">
            <img src={events} alt="Private Events" />
            <div className="card-content">
              <h3>Private Events</h3>
              <p>
                Host unforgettable celebrations in our private spaces, tailored
                to your vision with bespoke menus and impeccable service.
              </p>
            </div>
          </div>

          <div className="service-card">
            <img src={catering} alt="Catering" />
            <div className="card-content">
              <h3>Catering</h3>
              <p>
                Bring our culinary excellence to your venue from intimate
                gatherings to grand affairs, beautifully presented.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurServices;