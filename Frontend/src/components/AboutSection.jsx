import React, { useState, useEffect } from 'react';
import './AboutSection.css';
import muthuAbout from '../assets/Muthu (About).png';
import { fetchAbout } from '../api/client';

const AboutSection = () => {
  const [aboutData, setAboutData] = useState({
    label: 'ABOUT',
    title: 'Beyond the Code',
    paragraphs: [
      "I'm Muthukumaran, a passionate Full-Stack Developer focused on building impactful digital experiences with Spring Boot, React, and modern technologies.",
      "My journey started with curiosity and grew into a mission to create solutions that solve real-world problems. From designing intuitive interfaces to building scalable backend systems, I enjoy turning ideas into functional products.",
      "Beyond development, I'm deeply interested in AI, product building, freelancing, and continuous self-growth. I believe technology is not just about writing code - it's about creating meaningful experiences that make life better."
    ],
    portfolioLink: 'https://muthukumaran-portfolio.web.app'
  });

  useEffect(() => {
    fetchAbout()
      .then(data => {
        if (data) {
          setAboutData(data);
        }
      })
      .catch(err => console.error('Failed to load about data', err));
  }, []);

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
          <span className="about-label">{aboutData.label}</span>
          <h2 className="about-title">{aboutData.title}</h2>
          
          {aboutData.paragraphs && aboutData.paragraphs.map((p, idx) => (
            <p key={idx} className="about-text">{p}</p>
          ))}
          
          {aboutData.portfolioLink && (
            <button className="about-btn wib-btn-primary">
              <a href={aboutData.portfolioLink} target='_blank' rel="noopener noreferrer">
                View Portfolio
              </a>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
