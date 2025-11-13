// src/components/Hero.jsx
import React from 'react';
import { Container, Button } from 'react-bootstrap';
import './Hero.css'; // For hero-background and btn-custom-gold

function Hero() {
  return (
    <div className="hero-background">
      <div className="hero-overlay"></div> {/* Dark overlay */}
      <Container className="text-white"> {/* Content for the hero section */}
        <h1 className="display-4 fw-bold mb-3">Delivering Excellence Across Borders</h1>
        <p className="lead mb-4">Your Trusted Export Partner Worldwide</p>
        {/* <Button className="btn-custom-gold btn-lg">Get a Quote</Button> */}
      </Container>
    </div>
  );
}

export default Hero;