import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { servicesData as fallbackServicesData } from '../data/servicesData';
import { fetchServices } from '../api/client';
import logo from '../assets/logo.png';
import './SetupSite.css';

const SetupSite = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Default to Business/Starter if no state is passed
  const initialCategory = location.state?.category || 'Business';
  const initialPlanDetails = location.state?.plan || fallbackServicesData['Business'][0];
  
  const [category, setCategory] = useState(initialCategory);
  const [activePlanTitle, setActivePlanTitle] = useState(initialPlanDetails.title);
  const [services, setServices] = useState(fallbackServicesData);
  
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    businessName: '',
    businessType: '',
    domain: '',
    specifics: ''
  });
  const [errors, setErrors] = useState({});

  // Scroll to top on page load and fetch services
  useEffect(() => {
    window.scrollTo(0, 0);
    fetchServices()
      .then(data => {
        if (data && data.length > 0) {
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
      .catch(err => console.error('Failed to fetch services in setup', err));
  }, []);

  // Find current plan data
  const currentPlan = (services[category] || []).find(p => p.title === activePlanTitle) || (services[category] || fallbackServicesData[category])[0];

  const handlePlanChange = (title) => {
    setActivePlanTitle(title);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = ['fullName', 'phone', 'email', 'businessName', 'businessType', 'domain', 'specifics'];

    requiredFields.forEach((field) => {
      const value = formData[field]?.trim();
      if (!value) {
        newErrors[field] = 'This field is required';
      }
    });

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const sanitizedFormData = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value])
    );

    navigate('/success', {
      state: {
        planTitle: currentPlan.title,
        formData: sanitizedFormData
      }
    });
  };

  return (
    <div className="setup-site-container">
      {/* Header Section */}
      <header className="setup-header">
        <div className="header-left">
          <button className="back-btn" onClick={handleBack}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          <div className="logo-container" onClick={() => navigate('/')}>
            <img src={logo} alt="Logo" className="setup-logo-img" />
            <div className="setup-logo-text">
              <h1>MUTHU</h1>
              <p>Freelancing</p>
            </div>
          </div>
        </div>

        <div className="progress-indicator">
          <div className="step completed">
            <span className="step-icon check-circle">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="step-text">Plan</span>
          </div>
          <div className="step-line"></div>
          <div className="step active">
            <span className="step-icon number-circle active-number">2</span>
            <span className="step-text">Details</span>
          </div>
          <div className="step-line dashed"></div>
          <div className="step inactive">
            <span className="step-icon number-circle">3</span>
            <span className="step-text">We call you</span>
          </div>
        </div>
      </header>

      <div className="setup-title-area">
        <h1>Let's set up your site</h1>
        <p>Confirm your plan and tell us about your business we'll start building once payment is in.</p>
      </div>

      <div className="setup-content">
        {/* Left Column - Plan Details */}
        <div className="plan-summary-card">
          <div className="plan-toggle-pill">
            {(services[category] || []).map((plan) => (
              <button 
                key={plan.title}
                className={`plan-toggle-btn ${activePlanTitle === plan.title ? 'active' : ''}`}
                onClick={() => handlePlanChange(plan.title)}
              >
                {plan.title}
              </button>
            ))}
          </div>

          <div className="plan-details-content">
            <h2 className="plan-title-large">{currentPlan.title}</h2>
            <p className="plan-desc-text">{currentPlan.desc}</p>
            
            <div className="plan-price-large">
              <span className="price-amount">{currentPlan.price}</span>
              {currentPlan.subtext && <span className="price-suffix"> {currentPlan.subtext}</span>}
            </div>

            <div className="plan-features-box">
              <h4>{currentPlan.featuresTitle}</h4>
              <ul className="plan-features-list">
                {currentPlan.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="check-icon-orange">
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
          
          <p className="verify-text">
            Kindly verify that your submitted details are entirely accurate.
            we will send you a confirmation Email and call to verify the details before we start working on your project.
          </p>
        </div>

        {/* Right Column - Form */}
        <div className="checkout-form-card">
          <form className="setup-form" onSubmit={handleSubmit}>
            <section className="form-section">
              <h3 className="section-heading">YOUR DETAILS</h3>
              <div className="form-row two-col">
                <div className={`form-group ${errors.fullName ? 'has-error' : ''}`}>
                  <label>Full Name:</label>
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>
                <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
                  <label>Phone number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>
              </div>
              <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                <label>Email address:</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </section>

            <section className="form-section">
              <h3 className="section-heading">YOUR BUSINESS</h3>
              <div className="form-row two-col">
                <div className={`form-group ${errors.businessName ? 'has-error' : ''}`}>
                  <label>Business name:</label>
                  <input type="text" name="businessName" value={formData.businessName} onChange={handleInputChange} />
                  {errors.businessName && <span className="field-error">{errors.businessName}</span>}
                </div>
                <div className={`form-group ${errors.businessType ? 'has-error' : ''}`}>
                  <label>Business type:</label>
                  <input type="text" name="businessType" value={formData.businessType} onChange={handleInputChange} />
                  {errors.businessType && <span className="field-error">{errors.businessType}</span>}
                </div>
              </div>
              <div className={`form-group ${errors.domain ? 'has-error' : ''}`}>
                <label>Do you already own a domain?</label>
                <input type="text" name="domain" value={formData.domain} onChange={handleInputChange} />
                {errors.domain && <span className="field-error">{errors.domain}</span>}
              </div>
              <div className={`form-group ${errors.specifics ? 'has-error' : ''}`}>
                <label>Anything specific you want on the site?</label>
                <textarea rows="4" name="specifics" value={formData.specifics} onChange={handleInputChange}></textarea>
                {errors.specifics && <span className="field-error">{errors.specifics}</span>}
              </div>
            </section>

            <div className="price-summary-box">
              <div className="summary-row">
                <span className="summary-label">{currentPlan.title} plan</span>
                <span className="summary-value">{currentPlan.price}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Domain charges</span>
                <span className="summary-value">Quoted separately</span>
              </div>
              <div className="summary-row total-row">
                <span className="summary-label-bold">Estimated plan cost</span>
                <span className="summary-value-bold">{currentPlan.price}</span>
              </div>
            </div>

            <button type="submit" className="proceed-checkout-btn">
              Proceed
            </button>
            <p className="payment-notice">
              No payment now. We'll call you to confirm scope, and you pay once the work is delivered.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SetupSite;
