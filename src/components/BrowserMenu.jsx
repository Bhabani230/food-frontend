import "./BrowserMenu.css";

import Tea from "../assets/tea 1.png";
import Maindish from "../assets/maindishnew-removebg-preview.png"
import teaicon from "../assets/teaicon-removebg-preview.png"
import dessert from "../assets/dessert-removebg-preview.png"
import drinks from "../assets/drinks-removebg-preview.png"
import { Link } from "react-router-dom";



const BrowseMenu = () => {
  return (
    <div className="Browse-Menu-div">
      <h2 className="Heading">Browse Our Menu</h2>
      <div className="card-div">
        {/* 1st Card */}
        <div className="card">
          <div className="round">
            <img src={teaicon} alt="Tea" />
          </div>
          <h3 className="card-head">Breakfast</h3>
          <p className="card-para">
            In the new era of technology we look in the future with certainty and pride for our life.
          </p>
          <Link to="/ourmenu" style={{ textDecoration: 'none' }}><button className="card-btn" >Explore Menu</button></Link>
        </div>

        {/* 2nd Card */}
        <div className="card">
          <div className="round">
            <img src={Maindish} alt="Tea" />
          </div>
          <h3 className="card-head">Main Dish</h3>
          <p className="card-para">
            In the new era of technology we look in the future with certainty and pride for our life.
          </p>
          <Link to="/ourmenu" style={{ textDecoration: 'none' }}><button className="card-btn" >Explore Menu</button></Link>
        </div>

        {/* 3rd Card */}
        <div className="card">
          <div className="round">
            <img src={drinks} alt="Tea" />
          </div>
          <h3 className="card-head">Drinks</h3>
          <p className="card-para">
            In the new era of technology we look in the future with certainty and pride for our life.
          </p>
          <Link to="/ourmenu" style={{ textDecoration: 'none' }}><button className="card-btn" >Explore Menu</button></Link>
        </div>

        {/* 4th Card */}
        <div className="card">
          <div className="round">
            <img src={dessert} alt="Tea" />
          </div>
          <h3 className="card-head">Dessert</h3>
          <p className="card-para">
            In the new era of technology we look in the future with certainty and pride for our life.
          </p>
          <Link to="/ourmenu" style={{ textDecoration: 'none' }}><button className="card-btn" >Explore Menu</button></Link>
           {/* <button className="card-btn" onClick={}>Explore Menu</button> */}
          
        </div>
      </div>
    </div>
  );
};

export default BrowseMenu;

