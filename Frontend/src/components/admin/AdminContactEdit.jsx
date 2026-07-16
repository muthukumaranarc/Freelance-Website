import React, { useState, useEffect } from 'react';
import { fetchContact, updateContact } from '../../api/client';
import './AdminContactEdit.css';

const AdminContactEdit = ({ onError }) => {
  const [formData, setFormData] = useState({
    instagramUrl: '',
    linkedinUrl: '',
    emailAddress: '',
    whatsappUrl: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    fetchContact()
      .then(data => {
        if (data) {
          setFormData({
            instagramUrl: data.instagramUrl || '',
            linkedinUrl: data.linkedinUrl || '',
            emailAddress: data.emailAddress || '',
            whatsappUrl: data.whatsappUrl || ''
          });
        }
      })
      .catch(err => {
        console.error(err);
        onError('Failed to load Contact details.');
      })
      .finally(() => setLoading(false));
  }, [onError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.emailAddress.trim()) {
      onError('Email Address is required.');
      return;
    }

    setSaving(true);
    setStatusMessage(null);
    try {
      await updateContact(formData);
      setStatusMessage({ text: 'Contact links updated successfully!', type: 'success' });
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err) {
      onError(err.message || 'Failed to update Contact links.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="admin-section-loading">Loading Contact links...</div>;
  }

  return (
    <div className="admin-contact-edit">
      <div className="admin-contact-header">
        <h3>Edit Contact &amp; Media Links</h3>
        <p>Manage the social networks and contact links shown on the main page.</p>
      </div>

      {statusMessage && (
        <div className={`admin-status-toast ${statusMessage.type}`}>
          {statusMessage.text}
        </div>
      )}

      <form className="admin-contact-form" onSubmit={handleSubmit}>
        <div className="admin-form-group">
          <label htmlFor="contact-email">Email Address *</label>
          <p className="field-desc">Used for both copy-to-clipboard and the direct mail link.</p>
          <input
            id="contact-email"
            name="emailAddress"
            type="email"
            value={formData.emailAddress}
            onChange={handleChange}
            placeholder="muthukumaran.freelance@gmail.com"
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="contact-whatsapp">WhatsApp Link / Number</label>
          <p className="field-desc">E.g., https://wa.me/8610760407</p>
          <input
            id="contact-whatsapp"
            name="whatsappUrl"
            value={formData.whatsappUrl}
            onChange={handleChange}
            placeholder="https://wa.me/8610760407"
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="contact-linkedin">LinkedIn Profile URL</label>
          <input
            id="contact-linkedin"
            name="linkedinUrl"
            value={formData.linkedinUrl}
            onChange={handleChange}
            placeholder="https://www.linkedin.com/in/username"
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="contact-instagram">Instagram Profile URL</label>
          <input
            id="contact-instagram"
            name="instagramUrl"
            value={formData.instagramUrl}
            onChange={handleChange}
            placeholder="https://www.instagram.com/username"
          />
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

export default AdminContactEdit;
