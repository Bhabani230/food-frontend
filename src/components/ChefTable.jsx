import "./ChefTable.css";
import chefImage from "../assets/ctp1.jpg";
import {Link} from "react-router-dom"


const ChefTable = () => {
  return (
    <section className="chef-table-section">
      <div className="chef-table-container">

        <div className="chef-image">
          <img src={chefImage} alt="Chef's Table" />
        </div>

        <div className="chef-content">
          <span className="chef-label">
            EXCLUSIVE EXPERIENCE
          </span>

          <h2>The Chef's Table</h2>

          <p>
            An intimate eight-seat counter overlooking our open kitchen.
            Watch our chefs craft a multi-course tasting menu, paired
            with rare vintages selected by our sommelier.
          </p>
          <Link to="/booktable"   style={{ textDecoration: 'none' }}>
           <button className="reserve-btn">
            Reserve Your Seat
          </button>
          </Link>
          
        </div>

      </div>
    </section>
  );
};

export default ChefTable;