import React, { useState } from "react";
import "./styles/Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo">
        <a href="#hero">NIDHAGHAN</a>
      </div>

      <div className="hamburger" onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={open ? "nav-links active" : "nav-links"}>
        <li><a href="#hero">Home</a></li>
        <li><a href="#whyhireme">About</a></li>
        <li><a href="#Stats">Education</a></li>
        <li><a href="#Carousel">Skills</a></li>
        <li><a href="#contact">Connect</a></li>
      </ul>

      <button className="hire">
        <a href="#contact">Hire Me</a>
      </button>
    </nav>
  );
};

export default Navbar;
