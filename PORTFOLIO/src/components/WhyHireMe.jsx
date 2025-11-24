import React from "react";
import "./styles/WhyHireMe.css";

const WhyHireMe = () => {
  return (
    <section className="hire-section" id="whyhireme">
      <div className="hire-container">

        {/* LEFT SIDE CONTENT */}
        <div className="hire-content">
          <h2>Why Hire Me?</h2>
          <p>
            I am a passionate MERN Stack Developer with strong skills in 
            building modern, responsive, and user-friendly applications. 
            I focus on clean code, pixel-perfect designs, and delivering 
            high-quality results on time. I adapt quickly, solve problems 
            efficiently, and bring creative ideas to every project I work on.
          </p>

          <a href="#contact">
            <button className="hire-btn">Contact Me</button>
          </a>
        </div>

        {/* RIGHT SIDE STATEMENT BOX */}
        <div className="statement-box">
          <p className="statement">
            “I turn ideas into clean, fast, and modern web experiences.”
          </p>
        </div>

      </div>
    </section>
  );
};

export default WhyHireMe;
