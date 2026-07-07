import "./Navbar.css";
import logo from "../assets/food_logo.png";
import { CgProfile } from "react-icons/cg";
import { TiThMenu } from "react-icons/ti";
import { RxCross2 } from "react-icons/rx";

import { useState } from "react";
import { Link } from "react-router-dom";
function Navbar() {
    const [openMobile, setOpenMobile] = useState(false);
    const [openProfile, setOpenProfile] = useState(false);

    const closeAllDropdowns = () => {
        setOpenProfile(false);
    };

    const handleNavClick = () => {
        setOpenMobile(false);
        closeAllDropdowns();
    };

    return (

        <>
            <div className="navbar">


                {/* left div*/}
                <div className="nav_left">
                    <img className="logo" src={logo} alt="" />
                    <h1 className="heading">FODDIES CENTER</h1>

                </div>

                {/* center div*/}
                <div className="nav_center">
                    <Link to="/">home</Link>
                    <Link to="/service">services</Link>
                    <Link to="/about">about</Link>
                    <Link to="/OurFoods"> Foods</Link>
                    <Link to="/contact">contact</Link>
                </div>



                {/* right div*/}
                <div className="nav_right">

                    <Link to="/booktable" className="book-btns" onClick={handleNavClick}  style={{ textDecoration: 'none' }}>
                        book your order
                    </Link>
                    <CgProfile
                        className="icon"
                        size={45}
                        role="button"
                        tabIndex={0}
                        onClick={() => setOpenProfile(!openProfile)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") setOpenProfile(!openProfile);
                        }}
                    />

                    <div className="profile-dropdown" style={{ display: openProfile ? "block" : "none" }}>
                        <Link to="/login" onClick={handleNavClick}>
                            login
                        </Link>
                        <Link to="/register" onClick={handleNavClick}>
                            register
                        </Link>
                    </div>



                </div>
                <div className="menu">
                    {openMobile ?
                        <RxCross2 size={25} onClick={() => setOpenMobile(!openMobile)} /> :
                        <TiThMenu size={25} onClick={() => setOpenMobile(!openMobile)} />}

                </div>

                {/* mobile view */}
                {openMobile && (
                    <div className="mobile_menu">
                        <div className="mobile_menu_icons">
                    <Link to="/">home</Link>
                    <Link to="/service">services</Link>
                    <Link to="/about">about</Link>
                    <Link to="/OurFoods"> Foods</Link>
                    <Link to="/contact">contact</Link>
                    
                        </div>
                        <div className="mobile_btns">
                             <Link to="/booktable"  onClick={handleNavClick}  ><button className="book-btn" >book your order</button></Link>
                            
                            <Link to="/login" className="ls-btn"   style={{ textDecoration: 'none' }}>log in</Link>
                        </div>
                    </div>)}

            </div >
        </>
    )
}

export default Navbar;