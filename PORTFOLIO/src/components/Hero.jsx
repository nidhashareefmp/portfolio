import React from "react";
import "./styles/Hero.css";
import myPic from "../assets/my-pic.jpg"; 

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          Hello, I'm <span> NIDHA SHAREEF M P</span>
        </h1>
        <p>MERN Stack Developer • Front-end  • Designer</p>
        <button className="cv-btn">Download CV</button>
      </div>

      <img src={myPic} alt="profile" className="hero-img" />
    </section>
  );
};

export default Hero;
