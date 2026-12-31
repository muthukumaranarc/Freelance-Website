import NaveBar from './NaveBar.jsx';
import HeroSection from './HeroSection.jsx';
import WhatIBuildSection from './WhatIBuildSection.jsx';
import ProjectsSection from './ProjectsSection.jsx';
import AboutSection from './AboutSection.jsx';
import ServicesSection from './ServicesSection.jsx';
import ReviewsSection from './ReviewsSection.jsx';
import ContactSection from './ContactSection.jsx';
import Footer from './Footer.jsx';

function LandingPage({ brief, setBrief }) {
  return (
    <div className="app-container">
      <a className="skip-link" href="#hero">Skip to content</a>
      <NaveBar />
      <main>
        <HeroSection />
        <WhatIBuildSection />
        <ProjectsSection />
        <AboutSection />
        <ServicesSection />
        <ReviewsSection />
        <ContactSection brief={brief} setBrief={setBrief} />
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;
