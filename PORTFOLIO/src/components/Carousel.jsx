import React from "react";
import "./styles/Carousel.css";

const Carousel = () => {
  return (
    <section className="carousel">
      <h2>My Work</h2>

      <div className="carousel-box">
        <img src="https://via.placeholder.com/400x250" alt="project" />
        <img src="https://via.placeholder.com/400x250" alt="project" />
        <img src="https://via.placeholder.com/400x250" alt="project" />
      </div>
    </section>
  );
};

export default Carousel;
