import './HeroSection.css'
import muthu from "../assets/Muthu (Hero).webp"
import figma from "../assets/Figma.webp"
import mangoDB from "../assets/MangoDB.webp"
import reactJS from "../assets/React.webp"
import springBoot from "../assets/SpringBoot.webp"

const HeroSection = () => {
  return (
    <section id="hero" className="hero-section fade-in">
      <div className="hero-content">
        <div className='hero-left'>
          <h1>Transforming Your Ideas into Powerful</h1>
          <div className="highlight-wrapper">
            <span className="highlight-text">Web Solutions</span>
          </div>
          <p className="hero-desc">I build modern websites and web applications that help businesses grow, attract customers, and create a strong online presence.</p>
          <div className="hero-buttons">
            <a href="#services" className="btn btn-primary">Start a Project</a>    
            <a href="#projects" className="btn btn-secondary">View My Work</a>
          </div>
          <div className="hero-features">
            <span>✓ Responsive Design</span>
            <span>✓ Fast Delivery</span>
            <span>✓ Modern UI/UX</span>
            <span>✓ Full-Stack Solutions</span>
          </div>
        </div>

        <div className='hero-right'>
          <div className='hero-image-container'>
            <div className='hero-back'/>
            <img src={muthu} alt="Muthu" className="hero-img" fetchPriority="high" decoding="sync" />
            
            {/* Tech Stack Floating Badges */}
            <div className="floating-badge badge-figma" title="Figma">
              <img src={figma} alt="Figma" decoding="async" />
            </div>
            <div className="floating-badge badge-mongodb" title="MongoDB">
              <img src={mangoDB} alt="MongoDB" decoding="async" />
            </div>
            <div className="floating-badge badge-react" title="ReactJS">
              <img src={reactJS} alt="React" decoding="async" />
            </div>
            <div className="floating-badge badge-springboot" title="SpringBoot">
              <img src={springBoot} alt="SpringBoot" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;