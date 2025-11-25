import React from "react";
import "./styles/Carousel.css";
// import myPic from "../assets/my-pic.jpg"; 

// Import your 7 project images
import html from "../assets/html.jpg";
import css from "../assets/css.jpg";
import js from "../assets/js.jpg";
import react from "../assets/react.jpg";
import node from "../assets/node.jpg";
import mongo from "../assets/mongo.jpg";


// Put all images in one array
const images = [html, css, js, react, node, mongo,];

const Carousel = () => {
  return (
    <section className="carousel-section" id="Carousel">

      <div className="carousel-right">
        <h2>My Skills In:</h2>

        <div className="carousel-grid">
          {images.map((pic, index) => (
            <img key={index} src={pic} alt={`project-${index}`} />
          ))}
        </div>

        <a href="/NIDHA.pdf" download>
          <button className="download-btn">Download CV</button>
        </a>
      </div>

    </section>
  );
};

export default Carousel;
