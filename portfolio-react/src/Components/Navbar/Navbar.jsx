import React from "react";
import "./Navbar.css";
import Logo from "../../assets/Logo.png";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="bold">
        <h1>
          <b>SAYLEE</b>
        </h1>
      </div>

      <ul className="nav-menu">
        <li>Home</li>
        <li>About Me</li>
        <li>Services</li>
        <li>Portfolio</li>
        <li>Contact</li>
      </ul>
      <div className="nav-Connect">Connect With Me</div>
    </div>
  );
};

export default Navbar;
