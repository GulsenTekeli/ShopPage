import React from "react";
import "../Hero.css";

function Hero() {
  return (
    <section className="hero">
      <img src="src/assets/books.jpg"
        className="hero-image"
      />
      <div className="hero-text">
       <h1 className="hero-title">Welcome to Book Shop</h1>
      <p>Find your next favorite book</p>
      </div>
      
    </section>
  );
}

export default Hero;