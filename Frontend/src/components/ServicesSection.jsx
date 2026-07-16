import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicesData as fallbackServicesData } from '../data/servicesData';
import { fetchServices } from '../api/client';
import './ServicesSection.css';

const ServicesSection = () => {
  const [activeCategory, setActiveCategory] = useState('Business');
  const [services, setServices] = useState(fallbackServicesData);
  const navigate = useNavigate();

  useEffect(() => {
    fetchServices()
      .then(data => {
        if (data && data.length > 0) {
          // Group flat services by category
          const grouped = { Business: [], Personal: [], Custom: [] };
          data.forEach(s => {
            if (grouped[s.category]) {
              grouped[s.category].push({
                id: s.id,
                title: s.title,
                price: s.price,
                subtext: s.subtext,
                desc: s.desc,
                buttonText: s.buttonText,
                featuresTitle: s.featuresTitle,
                features: s.features || []
              });
            }
          });
          setServices(grouped);
        }
      })
      .catch(err => console.error('Failed to fetch services', err));
  }, []);

  const handleProceed = (e, planDetails) => {
    e.preventDefault();
    navigate('/setup', { state: { category: activeCategory, plan: planDetails } });
  };

  const getIndicatorPosition = () => {
    switch(activeCategory) {
      case 'Business': return '0%';
      case 'Personal': return '100%';
      case 'Custom': return '200%';
      default: return '0%';
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="services-header-wrapper">
        <div className="services-header">
          <span className="services-badge">My Services</span>
          <h2 className="services-title">Tailored Solutions for Your Project</h2>
          <p className="services-desc">
            Choose a service plan that matches your project requirements. From modern UI design implementations to robust fullstack platforms, I deliver quality on-time.
          </p>

          <div className="services-toggle-container">
            <div className="services-toggle-bar">
              <div 
                className="toggle-indicator" 
                style={{ transform: `translateX(${getIndicatorPosition()})` }}
              ></div>
              <button 
                className={`toggle-btn ${activeCategory === 'Business' ? 'active' : ''}`}
                onClick={() => setActiveCategory('Business')}
              >
                Business
              </button>
              <button 
                className={`toggle-btn ${activeCategory === 'Personal' ? 'active' : ''}`}
                onClick={() => setActiveCategory('Personal')}
              >
                Personal
              </button>
              <button 
                className={`toggle-btn ${activeCategory === 'Custom' ? 'active' : ''}`}
                onClick={() => setActiveCategory('Custom')}
              >
                Custom
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating Box positioned relative to the full wrapper width to align with the cards */}
        <div className="pay-after-box">
          <div className="shield-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22S4 17.5 4 11V5l8-3 8 3v6c0 6.5-8 11-8 11z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="pay-after-text">
            <strong>Pay After Project<br/>Completion</strong>
            <span>no advance payment</span>
          </div>
        </div>
      </div>

      <div className="services-cards-wrapper">
        <div className={`services-cards ${activeCategory === 'Custom' ? 'custom-layout' : ''}`}>
          {services[activeCategory] && services[activeCategory].map((service, index) => (
            <div key={index} className="service-card">
              <div className="card-header">
                <h3 className="service-title-text">{service.title}</h3>
                <p className="service-card-desc">{service.desc}</p>
                <div className="price-container">
                  <span className="price-num">{service.price}</span>
                  {service.subtext && (
                    <span className="price-term"> {service.subtext}</span>
                  )}
                </div>
              </div>

              <button className="service-btn" onClick={(e) => handleProceed(e, service)}>
                {service.buttonText}
              </button>

              <div className="features-section">
                <h4 className="features-title">{service.featuresTitle}</h4>
                <ul className="service-features-list">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="check-icon">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      <span className="feature-text">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
