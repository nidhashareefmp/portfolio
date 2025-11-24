import React from "react";
import "./styles/Hero.css";
import myPic from "../assets/my-pic.jpg"; 

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-left">
        <h1>
          Hello, I'm <span> NIDHA SHAREEF M P</span>
        </h1>
        <p>Front-end Developer (MERN) | React.js • Node.js • MongoDB • Express |</p> <p> BSc in Computer Science | Passion for Modern, Scalable Web Apps</p>

                <a href="/NIDHA.pdf" download>

        <button className="cv-btn">Download CV</button>
        </a>
      </div>

      <img src={myPic} alt="profile" className="hero-img" />
    </section>
  );
};

export default Hero;
