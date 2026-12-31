import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { categories, planURL } from '../data/enquiry';
import { servicesData } from '../data/servicesData';
import { useReveal } from '../hooks/useReveal';
import './ServicesSection.css';

const ServicesSection = () => {
  const [sectionRef, visible] = useReveal();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const category = params.get('category');
  const activeCategory = categories.includes(category) ? category : 'Business';

  return (
    <section id="services" className="services-section">
      <div ref={sectionRef} className={`services-header-wrapper reveal-section ${visible ? 'is-visible' : 'is-hidden'}`}>
        <div className="services-header">
          <h2 className="services-title">Website plans</h2>
          <p className="services-desc">
            Fixed prices are in Indian rupees (INR), plus domain charges. For international projects, larger builds or full-stack web apps, <a href="#contact">discuss a custom project</a>.
          </p>

          <div className="services-toggle-container">
            <div className="services-toggle-bar" role="group" aria-label="Plan category">
              <div className="toggle-indicator" style={{ transform: 'translateX(' + categories.indexOf(activeCategory) * 100 + '%)' }} />
              {categories.map(name => (
                <button type="button" key={name} aria-pressed={name === activeCategory}
                  className={'toggle-btn' + (name === activeCategory ? ' active' : '')}
                  onClick={() => navigate('/?category=' + name + '#services', { replace: true })}>
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>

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
        <div key={activeCategory} className={`services-cards ${activeCategory === 'Custom' ? 'custom-layout' : ''}`}>
          {servicesData[activeCategory] && servicesData[activeCategory].map((service, index) => (
            <article key={service.title} className="service-card" style={{ '--stagger': index }}>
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

              <Link className="service-btn" to={planURL(activeCategory, service)}
                aria-label={service.buttonText + ' with ' + activeCategory + ' ' + service.title}>
                {service.buttonText}
              </Link>

              <div className="features-section">
                <h4 className="features-title">{service.featuresTitle}</h4>
                <ul className="service-features-list">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="check-icon" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      <span className="feature-text">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
