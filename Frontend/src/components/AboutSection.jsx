import React from 'react';
import './AboutSection.css';
import muthuAbout from '../assets/Muthu (About).png';

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-left">
          <div className="about-image-wrapper">
            <div className="about-bg-circle"></div>
            <img src={muthuAbout} alt="Muthu" className="about-image" />
          </div>
        </div>

        <div className="about-right">
          <span className="about-label">ABOUT</span>
          <h2 className="about-title">Beyond the Code</h2>
          
          <p className="about-text">
            I'm Muthukumaran, a passionate Full-Stack Developer focused on building impactful digital experiences with Spring Boot, React, and modern technologies.
          </p>
          
          <p className="about-text">
            My journey started with curiosity and grew into a mission to create solutions that solve real-world problems. From designing intuitive interfaces to building scalable backend systems, I enjoy turning ideas into functional products.
          </p>

          <p className="about-text">
            Beyond development, I'm deeply interested in AI, product building, freelancing, and continuous self-growth. I believe technology is not just about writing code - it's about creating meaningful experiences that make life better.
          </p>
          <button className="about-btn wib-btn-primary">
            <a href="https://muthukumaran-portfolio.web.app" target='_blank'>
              View Portfolio
              {/* <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg> */}
            </a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
