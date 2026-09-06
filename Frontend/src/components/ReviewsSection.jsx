import React, { useState } from 'react';
import './ReviewsSection.css';

const initialReviews = [
  {
    id: 1,
    name: 'Kumar',
    role: 'Co-founder, Spark tex',
    rating: 5,
    starColor: '#0026e6',
    text: "It's intuitive, functional, easy-to-setup and presents content in an interactive and interesting way.",
    avatar: null
  },
  {
    id: 2,
    name: 'Praveen',
    role: 'CEO of EcoSys',
    rating: 4,
    starColor: '#9327e2',
    text: "It's intuitive, functional, easy-to-setup and presents content in an interactive and interesting way presents content in an interactive and interesting.",
    avatar: null
  },
  {
    id: 3,
    name: 'Rejech',
    role: 'Student at KSRCT',
    rating: 5,
    starColor: '#f39c12',
    text: "Thanks feed spring! It's the perfect tool for our business to show reviews and gain our customers trust. Feed spring is awesome! It connects reviews and gain our customers trust. directly to your Google business account for live, real content",
    avatar: null
  },
  {
    id: 4,
    name: 'Suriya Kumar',
    role: 'Co-founder, Spark tex',
    rating: 4,
    starColor: '#5fa85f',
    text: "It's intuitive, functional, easy-to-setup and interesting way.",
    avatar: null
  },
  {
    id: 5,
    name: 'Kamelish',
    role: 'Bakery shop owner',
    rating: 4,
    starColor: '#5fa85f',
    text: "It's intuitive, functional, easy-to-setup and presents content in an interactive and interesting way presents content in an interactive and interesting way.",
    avatar: null
  },
  {
    id: 6,
    name: 'Dhoni',
    role: 'Student at KSTCE',
    rating: 4,
    starColor: '#f39c12',
    text: "It's intuitive, functional, easy-to-setup and interesting way.",
    avatar: null
  }
];

const ReviewsSection = () => {
  const [reviewList, setReviewList] = useState(initialReviews);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalToggle, setModalToggle] = useState('landing');
  const [modalStep, setModalStep] = useState(1);

  const [formData, setFormData] = useState({
    name: '',
    about: '',
    review: ''
  });

  const [profilePicture, setProfilePicture] = useState(null);
  const [projectId, setProjectId] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [stepErrors, setStepErrors] = useState({});

  const renderStars = (ratingVal, color) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < ratingVal) {
        stars.push(<span key={i} className="star-char filled" style={{ color }}>★</span>);
      } else {
        stars.push(<span key={i} className="star-char empty" style={{ color }}>☆</span>);
      }
    }
    return stars;
  };

  const handleAddReview = () => {
    alert('🌟 This feature connects to my backend server, which is currently offline as it is under active development. Please check back in about a week — I will have it ready for you! 🙏');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (stepErrors[name]) {
      setStepErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleProfilePictureChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfilePicture(URL.createObjectURL(e.target.files[0]));
    }
  };

  const validateStep1 = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.about.trim()) errors.about = 'About is required';
    if (!formData.review.trim()) errors.review = 'Review is required';
    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = () => {
    const errors = {};
    if (!projectId.trim()) errors.projectId = 'Project ID is required';
    if (!rating) errors.rating = 'Rating is required';
    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (modalStep === 1) {
      if (validateStep1()) {
        setStepErrors({});
        setModalStep(2);
      }
    } else if (modalStep === 2) {
      if (validateStep2()) {
        setStepErrors({});
        setModalStep(3);
      }
    }
  };

  const handlePrevious = () => {
    setStepErrors({});
    if (modalStep === 2) {
      setModalStep(1);
    } else if (modalStep === 3) {
      setModalStep(2);
    }
  };

  const handleFinish = () => {
    const newReview = {
      id: Date.now(),
      name: formData.name,
      role: formData.about,
      rating: rating,
      starColor: '#034334',
      text: formData.review,
      avatar: profilePicture
    };
    setReviewList([newReview, ...reviewList]);
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ name: '', about: '', review: '' });
    setModalToggle('landing');
    setModalStep(1);
    setProfilePicture(null);
    setProjectId('');
    setRating(0);
    setHoverRating(0);
    setStepErrors({});
  };

  const activeRating = hoverRating || rating;

  const getColumns = () => {
    const col1 = [];
    const col2 = [];
    const col3 = [];

    reviewList.forEach((review, index) => {
      if (index % 3 === 0) {
        col1.push(review);
      } else if (index % 3 === 1) {
        col2.push(review);
      } else {
        col3.push(review);
      }
    });

    return [col1, col2, col3];
  };

  const [col1, col2, col3] = getColumns();

  return (
    <section id="reviews" className="reviews-section">
      <div className="reviews-header-container">
        <div className="reviews-header-left">
          <h2 className="reviews-main-title">What people say</h2>
          <p className="reviews-subtitle">A few thoughts from people who have experienced the value of working together.</p>
        </div>
        <button className="add-review-btn" onClick={handleAddReview}>Add Review</button>
      </div>

      <div className="reviews-masonry">
        <div className="reviews-col">
          {col1.map((review) => (
            <div key={review.id} className="review-card-custom">
              <div className="rating-container-custom">
                {renderStars(review.rating, review.starColor)}
              </div>
              <p className="review-text-custom">"{review.text}"</p>
              <div className="review-user-custom">
                {review.avatar ? (
                  <img src={review.avatar} alt={review.name} className="user-avatar-custom image-avatar" />
                ) : (
                  <div className="user-avatar-custom gray-avatar"></div>
                )}
                <div className="user-info-custom">
                  <h4 className="user-name-custom">{review.name}</h4>
                  <span className="user-role-custom">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reviews-col">
          {col2.map((review) => (
            <div key={review.id} className="review-card-custom">
              <div className="rating-container-custom">
                {renderStars(review.rating, review.starColor)}
              </div>
              <p className="review-text-custom">"{review.text}"</p>
              <div className="review-user-custom">
                {review.avatar ? (
                  <img src={review.avatar} alt={review.name} className="user-avatar-custom image-avatar" />
                ) : (
                  <div className="user-avatar-custom gray-avatar"></div>
                )}
                <div className="user-info-custom">
                  <h4 className="user-name-custom">{review.name}</h4>
                  <span className="user-role-custom">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reviews-col">
          {col3.map((review) => (
            <div key={review.id} className="review-card-custom">
              <div className="rating-container-custom">
                {renderStars(review.rating, review.starColor)}
              </div>
              <p className="review-text-custom">"{review.text}"</p>
              <div className="review-user-custom">
                {review.avatar ? (
                  <img src={review.avatar} alt={review.name} className="user-avatar-custom image-avatar" />
                ) : (
                  <div className="user-avatar-custom gray-avatar"></div>
                )}
                <div className="user-info-custom">
                  <h4 className="user-name-custom">{review.name}</h4>
                  <span className="user-role-custom">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
          <div className="trust-modal-content">
            <div className="trust-progress-bar">
              <div
                className="trust-progress-fill"
                style={{ width: modalStep === 1 ? '30%' : modalStep === 2 ? '65%' : '100%' }}
              ></div>
            </div>

            <h2 className="trust-modal-title">Trust &amp; Transparency</h2>
            <p className="trust-modal-subtitle">Honest feedback from verified clients.</p>

            {/* Step 1: Basic Info */}
            {modalStep === 1 && (
              <>
                <div className="trust-toggle-row">
                  <span className={`trust-toggle-label ${modalToggle === 'landing' ? 'active' : ''}`}>Landing page</span>
                  <button
                    className="trust-toggle-switch"
                    onClick={() => setModalToggle((prev) => (prev === 'landing' ? 'portfolio' : 'landing'))}
                    type="button"
                  >
                    <span className={`trust-toggle-knob ${modalToggle === 'portfolio' ? 'right' : ''}`}></span>
                  </button>
                  <span className={`trust-toggle-label ${modalToggle === 'portfolio' ? 'active' : ''}`}>Portfolio</span>
                </div>

                <form className="trust-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="trust-form-group">
                    <label className="trust-form-label">Name:</label>
                    <input
                      type="text"
                      name="name"
                      className={`trust-form-input ${stepErrors.name ? 'trust-input-error' : ''}`}
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                    {stepErrors.name && <span className="trust-error-text">{stepErrors.name}</span>}
                  </div>

                  <div className="trust-form-group">
                    <label className="trust-form-label">About:</label>
                    <input
                      type="text"
                      name="about"
                      className={`trust-form-input ${stepErrors.about ? 'trust-input-error' : ''}`}
                      value={formData.about}
                      onChange={handleInputChange}
                    />
                    {stepErrors.about && <span className="trust-error-text">{stepErrors.about}</span>}
                  </div>

                  <div className="trust-form-group">
                    <label className="trust-form-label">Review:</label>
                    <textarea
                      name="review"
                      className={`trust-form-textarea ${stepErrors.review ? 'trust-input-error' : ''}`}
                      rows={4}
                      value={formData.review}
                      onChange={handleInputChange}
                    />
                    {stepErrors.review && <span className="trust-error-text">{stepErrors.review}</span>}
                  </div>

                  <div className="trust-form-actions">
                    <button type="button" className="trust-dismiss-btn" onClick={closeModal}>Dismiss</button>
                    <button type="button" className="trust-next-btn" onClick={handleNext}>Next</button>
                  </div>
                </form>
              </>
            )}

            {/* Step 2: Profile & Rating */}
            {modalStep === 2 && (
              <>
                <div className="trust-step2-layout">
                  <div className="trust-avatar-section">
                    <div className="trust-avatar-circle">
                      {profilePicture ? (
                        <img src={profilePicture} alt="Profile" className="trust-avatar-img" />
                      ) : (
                        <svg className="trust-avatar-placeholder" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="40" cy="40" r="39" stroke="#034334" strokeWidth="2"/>
                          <circle cx="40" cy="30" r="12" stroke="#034334" strokeWidth="2"/>
                          <path d="M16 68c0-13.255 10.745-24 24-24s24 10.745 24 24" stroke="#034334" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      )}
                    </div>
                    <p className="trust-avatar-text">Add your profile picture</p>
                    <label className="trust-add-btn">
                      Add
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePictureChange}
                        className="trust-file-input"
                      />
                    </label>
                  </div>

                  <div className="trust-step2-fields">
                    <div className="trust-form-group">
                      <label className="trust-form-label">Project ID:</label>
                      <input
                        type="text"
                        className={`trust-form-input ${stepErrors.projectId ? 'trust-input-error' : ''}`}
                        value={projectId}
                        onChange={(e) => {
                          setProjectId(e.target.value);
                          if (stepErrors.projectId) setStepErrors((prev) => ({ ...prev, projectId: '' }));
                        }}
                      />
                      {stepErrors.projectId && <span className="trust-error-text">{stepErrors.projectId}</span>}
                    </div>

                    <div className="trust-form-group">
                      <label className="trust-form-label">Rating:</label>
                      <div className="trust-star-rating">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            className={`trust-star-btn ${star <= activeRating ? 'active' : ''}`}
                            onClick={() => {
                              setRating(star);
                              if (stepErrors.rating) setStepErrors((prev) => ({ ...prev, rating: '' }));
                            }}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                      {stepErrors.rating && <span className="trust-error-text">{stepErrors.rating}</span>}
                    </div>
                  </div>
                </div>

                <div className="trust-form-actions">
                  <button type="button" className="trust-dismiss-btn" onClick={handlePrevious}>Previous</button>
                  <button type="button" className="trust-next-btn" onClick={handleNext}>Next</button>
                </div>
              </>
            )}

            {/* Step 3: Success */}
            {modalStep === 3 && (
              <div className="trust-step3">
                <div className="trust-success-icon">
                  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="48" fill="#034334"/>
                    <path d="M30 50L44 64L70 36" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="trust-step3-text">
                  The Review say created, the review message will start showing in website after the verification.
                </p>
                <button type="button" className="trust-finish-btn" onClick={handleFinish}>Finish</button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default ReviewsSection;
