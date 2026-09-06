import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.webp';
import './SuccessPage.css';
import './SetupSite.css';

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Extract data from location state or provide fallbacks
  const { planTitle = 'Professional', formData = {} } = location.state || {};
  const {
    fullName = 'XYZ',
    businessName = 'Sharma Interiors',
    phone = '98765 43210',
    email = 'ananya@business.com'
  } = formData;

  // Simple extraction of first name
  const firstName = fullName.split(' ')[0] || 'XYZ';

  return (
    <div className="success-page-container">
      {/* Header Section */}
      <header className="setup-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate(-1)}>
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
          <div className="step completed">
            <span className="step-icon check-circle">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="step-text">Details</span>
          </div>
          <div className="step-line dashed"></div>
          <div className="step active">
            <span className="step-icon number-circle active-number">3</span>
            <span className="step-text">We call you</span>
          </div>
        </div>
      </header>

      <div className="success-content">
        {/* Left Column */}
        <div className="success-left-col">
          <h1 className="success-heading">
            Thanks, {firstName}<br/>
            We've received your details
          </h1>
          <p className="success-intro">
            Your project details are safely with us. Before any work begins, we'll
            give you a call to walk through your requirements, content, and timeline
            so there are no surprises later. Take a look at the steps below to see
            what's coming next.
          </p>

          <h3 className="timeline-heading">WHAT HAPPENS NEXT</h3>
          
          <div className="success-timeline">
            <div className="timeline-item">
              <div className="timeline-icon filled">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="timeline-content">
                <h4>Order received</h4>
                <p>We have your plan and project details.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-icon outline">2</div>
              <div className="timeline-content">
                <h4>We call you - usually within 24 hours</h4>
                <p>We'll go over your requirements, content, and timeline.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-icon outline">3</div>
              <div className="timeline-content">
                <h4>We build your site</h4>
                <p>Work begins once the scope is confirmed on the call.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-icon outline">4</div>
              <div className="timeline-content">
                <h4>You review and pay</h4>
                <p>Payment is collected only once you're happy with the final site.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="success-right-col">
          <div className="order-summary-card">
            <div className="big-check-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            <h2 className="order-title">Got it — your order is in</h2>
            <p className="order-desc">
              There's nothing to pay right now we'll call you to go<br/>
              over your project before any work begins.
            </p>

            <div className="order-details-box">
              <div className="detail-row highlight-row">
                <span className="detail-label">Plan selected:</span>
                <span className="detail-value">{planTitle}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Business:</span>
                <span className="detail-value">{businessName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{phone}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Order ref:</span>
                <span className="detail-value">#AWS-20461</span>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-whatsapp">WhatsApp</button>
              <button className="btn-phone">Phone call</button>
            </div>
            
            <p className="order-footer-text">
              We'll call you to confirm scope, and you pay once the work is delivered.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;
