import React, { useState, useEffect } from 'react';
import { fetchAbout, updateAbout } from '../../api/client';
import './AdminAboutEdit.css';

const AdminAboutEdit = ({ onError }) => {
  const [formData, setFormData] = useState({
    label: '',
    title: '',
    paragraphs: [''],
    portfolioLink: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    fetchAbout()
      .then(data => {
        if (data) {
          setFormData({
            label: data.label || 'ABOUT',
            title: data.title || '',
            paragraphs: data.paragraphs && data.paragraphs.length > 0 ? data.paragraphs : [''],
            portfolioLink: data.portfolioLink || ''
          });
        }
      })
      .catch(err => {
        console.error(err);
        onError('Failed to load About details.');
      })
      .finally(() => setLoading(false));
  }, [onError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleParagraphChange = (index, value) => {
    const newParagraphs = [...formData.paragraphs];
    newParagraphs[index] = value;
    setFormData(prev => ({ ...prev, paragraphs: newParagraphs }));
  };

  const addParagraph = () => {
    setFormData(prev => ({ ...prev, paragraphs: [...prev.paragraphs, ''] }));
  };

  const removeParagraph = (index) => {
    if (formData.paragraphs.length <= 1) return;
    const newParagraphs = formData.paragraphs.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, paragraphs: newParagraphs }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.label.trim() || !formData.title.trim()) {
      onError('Label and Title are required.');
      return;
    }

    // Filter out blank paragraphs
    const filteredParagraphs = formData.paragraphs.filter(p => p.trim() !== '');
    if (filteredParagraphs.length === 0) {
      onError('At least one paragraph is required.');
      return;
    }

    setSaving(true);
    setStatusMessage(null);
    try {
      const payload = {
        ...formData,
        paragraphs: filteredParagraphs
      };
      await updateAbout(payload);
      setStatusMessage({ text: 'About details updated successfully!', type: 'success' });
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err) {
      onError(err.message || 'Failed to update About details.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="admin-section-loading">Loading About details...</div>;
  }

  return (
    <div className="admin-about-edit">
      <div className="admin-about-header">
        <h3>Edit About Section</h3>
        <p>Customize the content shown in the "About" area of your main website.</p>
      </div>

      {statusMessage && (
        <div className={`admin-status-toast ${statusMessage.type}`}>
          {statusMessage.text}
        </div>
      )}

      <form className="admin-about-form" onSubmit={handleSubmit}>
        <div className="admin-form-group">
          <label htmlFor="about-label">Section Label *</label>
          <input
            id="about-label"
            name="label"
            value={formData.label}
            onChange={handleChange}
            placeholder="e.g. ABOUT"
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="about-title">Section Title *</label>
          <input
            id="about-title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Beyond the Code"
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="about-portfolio">Portfolio Link</label>
          <input
            id="about-portfolio"
            name="portfolioLink"
            value={formData.portfolioLink}
            onChange={handleChange}
            placeholder="https://example.com"
          />
        </div>

        <div className="admin-form-group paragraphs-group">
          <label>Description Paragraphs *</label>
          <p className="field-desc">Manage the narrative text blocks. Blank paragraphs will be ignored.</p>
          
          {formData.paragraphs.map((paragraph, index) => (
            <div key={index} className="about-paragraph-row">
              <textarea
                value={paragraph}
                onChange={(e) => handleParagraphChange(index, e.target.value)}
                placeholder={`Paragraph ${index + 1}`}
                rows={3}
                required
              />
              <button
                type="button"
                className="remove-paragraph-btn"
                onClick={() => removeParagraph(index)}
                disabled={formData.paragraphs.length <= 1}
                title="Delete Paragraph"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>
          ))}

          <button type="button" className="add-paragraph-btn" onClick={addParagraph}>
            + Add Paragraph
          </button>
        </div>

        <div className="admin-form-actions">
          <button type="submit" className="admin-save-btn" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminAboutEdit;
