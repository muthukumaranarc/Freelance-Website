import { useState, useEffect, useEffectEvent } from 'react';
import { fetchServices, createService, updateService, deleteService } from '../../api/client';
import './AdminServicesEdit.css';

const AdminServicesEdit = ({ onError }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Business');
  const [editingPlan, setEditingPlan] = useState(null); // plan object to edit, or {} for new plan
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // Modal Form State
  const [formFields, setFormFields] = useState({
    category: 'Business',
    title: '',
    price: '',
    subtext: '',
    desc: '',
    buttonText: 'Proceed',
    featuresTitle: 'Included in This Plan:',
    features: [],
    displayOrder: ''
  });
  const [newFeatureText, setNewFeatureText] = useState('');

  const reportLoadError = useEffectEvent(() => onError('Failed to load service plans.'));

  useEffect(() => {
    let cancelled = false;
    fetchServices().then(data => {
      if (!cancelled) setServices(data || []);
    }).catch(() => {
      if (!cancelled) reportLoadError();
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  const showSuccess = (msg) => {
    setStatusMessage({ text: msg, type: 'success' });
    setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleOpenEdit = (plan) => {
    setEditingPlan(plan);
    setFormFields({
      category: plan.category || 'Business',
      title: plan.title || '',
      price: plan.price || '',
      subtext: plan.subtext || '',
      desc: plan.desc || '',
      buttonText: plan.buttonText || 'Proceed',
      featuresTitle: plan.featuresTitle || 'Included in This Plan:',
      features: plan.features ? [...plan.features] : [],
      displayOrder: plan.displayOrder ?? ''
    });
    setNewFeatureText('');
  };

  const handleOpenAdd = () => {
    setEditingPlan({});
    setFormFields({
      category: activeTab,
      title: '',
      price: '',
      subtext: '',
      desc: '',
      buttonText: 'Proceed',
      featuresTitle: 'Included in This Plan:',
      features: [],
      displayOrder: ''
    });
    setNewFeatureText('');
  };

  const handleCloseModal = () => {
    setEditingPlan(null);
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormFields(prev => ({ ...prev, [name]: value }));
  };

  const handleAddFeature = (e) => {
    e.preventDefault();
    if (!newFeatureText.trim()) return;
    setFormFields(prev => ({
      ...prev,
      features: [...prev.features, newFeatureText.trim()]
    }));
    setNewFeatureText('');
  };

  const handleRemoveFeature = (indexToRemove) => {
    setFormFields(prev => ({
      ...prev,
      features: prev.features.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const handleDeletePlan = async (plan) => {
    if (!window.confirm(`Delete plan "${plan.title}" under ${plan.category}? This cannot be undone.`)) return;

    try {
      await deleteService(plan.id);
      setServices(prev => prev.filter(p => p.id !== plan.id));
      showSuccess('Service plan deleted successfully!');
    } catch (err) {
      onError(err.message || 'Failed to delete service plan.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formFields.title.trim() || !formFields.category) {
      onError('Title and Category are required.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...formFields,
        title: formFields.title.trim(),
        price: formFields.price.trim(),
        subtext: formFields.subtext.trim(),
        desc: formFields.desc.trim(),
        buttonText: formFields.buttonText.trim(),
        featuresTitle: formFields.featuresTitle.trim(),
        displayOrder: formFields.displayOrder !== '' ? Number(formFields.displayOrder) : null
      };

      const isNew = !editingPlan.id;
      if (isNew) {
        const saved = await createService(payload);
        setServices(prev => [...prev, saved].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)));
        showSuccess('New service plan added successfully!');
      } else {
        const saved = await updateService(editingPlan.id, payload);
        setServices(prev => prev.map(p => p.id === editingPlan.id ? saved : p).sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)));
        showSuccess('Service plan updated successfully!');
      }
      setEditingPlan(null);
    } catch (err) {
      onError(err.message || 'Failed to save service plan.');
    } finally {
      setSaving(false);
    }
  };

  // Filter plans based on the active tab
  const filteredPlans = services.filter(p => p.category === activeTab);

  if (loading) {
    return <div className="admin-section-loading">Loading service plans...</div>;
  }

  return (
    <div className="admin-services-edit">
      <div className="admin-services-header">
        <div>
          <h3>My Services</h3>
          <p>Configure pricing, details, and list of features for your freelance service plans.</p>
        </div>
        <button className="add-plan-btn" onClick={handleOpenAdd}>
          + Add New Plan
        </button>
      </div>

      {statusMessage && (
        <div className={`admin-status-toast ${statusMessage.type}`}>
          {statusMessage.text}
        </div>
      )}

      {/* Category Tabs */}
      <div className="services-admin-tabs">
        {['Business', 'Personal', 'Custom'].map(cat => (
          <button
            key={cat}
            className={`services-admin-tab ${activeTab === cat ? 'active' : ''}`}
            onClick={() => setActiveTab(cat)}
          >
            {cat} Plans
          </button>
        ))}
      </div>

      {/* Plans List */}
      <div className="admin-plans-container">
        {filteredPlans.length === 0 ? (
          <div className="admin-plans-empty">
            <p>No plans configured in this category.</p>
            <button className="add-plan-btn" onClick={handleOpenAdd}>
              Add First Plan
            </button>
          </div>
        ) : (
          <div className="admin-plans-grid">
            {filteredPlans.map(plan => (
              <div key={plan.id} className="admin-plan-card">
                <div className="admin-plan-card-header">
                  <div>
                    <h4>{plan.title}</h4>
                    <span className="admin-plan-price">{plan.price}</span>
                    {plan.subtext && <span className="admin-plan-subtext"> {plan.subtext}</span>}
                  </div>
                  <span className="order-badge">Order: {plan.displayOrder || 'None'}</span>
                </div>
                <p className="admin-plan-desc">{plan.desc}</p>
                <div className="admin-plan-features-summary">
                  <strong>Features ({plan.features?.length || 0}):</strong>
                  <ul>
                    {plan.features?.slice(0, 3).map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                    {plan.features?.length > 3 && <li>...and {plan.features.length - 3} more</li>}
                  </ul>
                </div>
                <div className="admin-plan-card-actions">
                  <button className="plan-edit-btn" onClick={() => handleOpenEdit(plan)}>
                    Edit Plan
                  </button>
                  <button className="plan-delete-btn" onClick={() => handleDeletePlan(plan)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {editingPlan && (
        <div className="admin-modal-overlay" onClick={handleCloseModal}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>{!editingPlan.id ? 'Add Service Plan' : 'Edit Service Plan'}</h3>
              <button className="admin-modal-close" onClick={handleCloseModal}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="admin-modal-body">
              <form className="admin-edit-form" onSubmit={handleSubmit}>
                <div className="admin-edit-row">
                  <div className="admin-edit-field flex-1">
                    <label>Category *</label>
                    <select
                      name="category"
                      value={formFields.category}
                      onChange={handleFieldChange}
                      required
                    >
                      <option value="Business">Business</option>
                      <option value="Personal">Personal</option>
                      <option value="Custom">Custom</option>
                    </select>
                  </div>
                  <div className="admin-edit-field flex-2">
                    <label>Plan Title *</label>
                    <input
                      name="title"
                      value={formFields.title}
                      onChange={handleFieldChange}
                      placeholder="e.g. Starter, Premium"
                      required
                    />
                  </div>
                </div>

                <div className="admin-edit-row">
                  <div className="admin-edit-field flex-1">
                    <label>Price *</label>
                    <input
                      name="price"
                      value={formFields.price}
                      onChange={handleFieldChange}
                      placeholder="e.g. ₹1999, Custom pricing"
                      required
                    />
                  </div>
                  <div className="admin-edit-field flex-1">
                    <label>Price Subtext</label>
                    <input
                      name="subtext"
                      value={formFields.subtext}
                      onChange={handleFieldChange}
                      placeholder="e.g. + Domain charges"
                    />
                  </div>
                </div>

                <div className="admin-edit-field">
                  <label>Plan Description *</label>
                  <textarea
                    name="desc"
                    value={formFields.desc}
                    onChange={handleFieldChange}
                    placeholder="Short description of what this plan delivers."
                    rows={2}
                    required
                  />
                </div>

                <div className="admin-edit-row">
                  <div className="admin-edit-field flex-1">
                    <label>Button Text *</label>
                    <input
                      name="buttonText"
                      value={formFields.buttonText}
                      onChange={handleFieldChange}
                      placeholder="e.g. Proceed"
                      required
                    />
                  </div>
                  <div className="admin-edit-field flex-1">
                    <label>Features Section Title *</label>
                    <input
                      name="featuresTitle"
                      value={formFields.featuresTitle}
                      onChange={handleFieldChange}
                      placeholder="e.g. Included in This Plan:"
                      required
                    />
                  </div>
                  <div className="admin-edit-field flex-half">
                    <label>Display Order</label>
                    <input
                      name="displayOrder"
                      type="number"
                      value={formFields.displayOrder}
                      onChange={handleFieldChange}
                      placeholder="Order"
                      min="1"
                    />
                  </div>
                </div>

                {/* Features List Form Builder */}
                <div className="features-builder-section">
                  <label>Features List Builder</label>
                  <p className="field-desc">Add and remove list items that represent deliverables in this plan.</p>
                  
                  <div className="feature-add-input-row">
                    <input
                      type="text"
                      value={newFeatureText}
                      onChange={e => setNewFeatureText(e.target.value)}
                      placeholder="Type a feature deliverable..."
                    />
                    <button type="button" onClick={handleAddFeature}>
                      Add
                    </button>
                  </div>

                  <ul className="builder-features-list">
                    {formFields.features.map((feature, idx) => (
                      <li key={idx} className="builder-feature-item">
                        <span>{feature}</span>
                        <button
                          type="button"
                          className="delete-feature-item-btn"
                          onClick={() => handleRemoveFeature(idx)}
                          title="Remove item"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </form>
            </div>

            <div className="admin-modal-footer">
              <button className="admin-modal-cancel" onClick={handleCloseModal}>
                Cancel
              </button>
              <button className="admin-modal-save" onClick={handleSubmit} disabled={saving}>
                {saving ? 'Saving...' : !editingPlan.id ? 'Add Plan' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServicesEdit;
