import React from 'react';
import './Footer.css';
import logo from '../assets/logo.webp';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <div className="footer-logo">
            <img src={logo} alt="Logo" loading="lazy" decoding="async" />
            <div className="footer-logo-text">
              <h2>MUTHU</h2>
              <p>Freelancing</p>
            </div>
          </div>
          <p className="footer-motto">
            Crafting scalable fullstack solutions and intuitive user designs to grow your online footprint.
          </p>
        </div>

        <div className="footer-right">
            <h4>Quick Links</h4>
            <div className="footer-nav">
              <a href="#hero">Home</a>
              <a href="#projects">Projects</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#reviews">Reviews</a>
              <a href="#contact">Contact</a>
            </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>{new Date().getFullYear()} Muthu Freelancing. All rights reserved.</p>
        <p>Designed and Built with React JS &amp; Spring Boot</p>
      </div>
    </footer>
  );
};

export default Footer;
