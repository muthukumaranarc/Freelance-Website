import React, { useMemo, useState } from 'react';
import { createProject, updateProject } from '../../api/client';
import './AdminProjectEdit.css';

const AdminProjectEdit = ({ project, onSave, onClose, onError }) => {
  const isNewProject = !project?.id;
  const [formData, setFormData] = useState({
    title: project?.title || '',
    description: project?.description || '',
    siteUrl: project?.siteUrl || '',
    codeUrl: project?.codeUrl || '',
    displayOrder: project?.displayOrder ?? '',
    active: project?.active !== undefined ? project.active : true,
    imageFile: null,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(project?.image || '');

  const imageLabel = useMemo(
    () => (formData.imageFile ? formData.imageFile.name : 'Choose an image'),
    [formData.imageFile],
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;

    setFormData((prev) => ({
      ...prev,
      imageFile: file,
    }));

    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, image: undefined }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!previewUrl && !formData.imageFile) {
      newErrors.image = 'Project image is required';
    }
    if (!formData.siteUrl.trim()) {
      newErrors.siteUrl = 'Site link is required';
    }
    if (!formData.codeUrl.trim()) {
      newErrors.codeUrl = 'Code link is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        siteUrl: formData.siteUrl.trim(),
        codeUrl: formData.codeUrl.trim(),
        active: formData.active,
        imageFile: formData.imageFile,
      };

      if (formData.displayOrder !== '' && formData.displayOrder !== null) {
        payload.displayOrder = Number(formData.displayOrder);
      }

      const saved = isNewProject
        ? await createProject(payload)
        : await updateProject(project.id, payload);

      onSave(saved, isNewProject);
    } catch (err) {
      if (err.status === 401) {
        onError('Session expired. Please login again.');
      } else {
        onError(err.message || 'Failed to save project');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-modal-overlay" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h3>{isNewProject ? 'Add Project' : 'Edit Project'}</h3>
          <button className="admin-modal-close" onClick={onClose} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="admin-modal-body">
          <form className="admin-edit-form" onSubmit={handleSubmit}>
            <div className="admin-edit-field">
              <label htmlFor="edit-title">Project Title *</label>
              <input
                id="edit-title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter project title"
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="admin-edit-field-error">{errors.title}</span>}
            </div>

            <div className="admin-edit-field">
              <label htmlFor="edit-desc">Description *</label>
              <textarea
                id="edit-desc"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter project description"
                className={errors.description ? 'error' : ''}
                rows={3}
              />
              {errors.description && <span className="admin-edit-field-error">{errors.description}</span>}
            </div>

            <div className="admin-edit-field">
              <label htmlFor="edit-image">Project Image *</label>
              <input
                id="edit-image"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className={errors.image ? 'error' : ''}
              />
              <span className="admin-edit-image-name">{imageLabel}</span>
              {errors.image && <span className="admin-edit-field-error">{errors.image}</span>}
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="admin-edit-image-preview"
                />
              )}
            </div>

            <div className="admin-edit-field">
              <label htmlFor="edit-siteUrl">Website URL *</label>
              <input
                id="edit-siteUrl"
                name="siteUrl"
                value={formData.siteUrl}
                onChange={handleChange}
                placeholder="https://example.com"
                className={errors.siteUrl ? 'error' : ''}
              />
              {errors.siteUrl && <span className="admin-edit-field-error">{errors.siteUrl}</span>}
            </div>

            <div className="admin-edit-field">
              <label htmlFor="edit-codeUrl">GitHub Repository URL *</label>
              <input
                id="edit-codeUrl"
                name="codeUrl"
                value={formData.codeUrl}
                onChange={handleChange}
                placeholder="https://github.com/user/repo"
                className={errors.codeUrl ? 'error' : ''}
              />
              {errors.codeUrl && <span className="admin-edit-field-error">{errors.codeUrl}</span>}
            </div>

            <div className="admin-edit-field">
              <label htmlFor="edit-order">Display Order</label>
              <input
                id="edit-order"
                name="displayOrder"
                type="number"
                value={formData.displayOrder}
                onChange={handleChange}
                placeholder="Leave empty for default ordering"
                min="0"
              />
            </div>

            <div className="admin-edit-active-toggle">
              <input
                id="edit-active"
                name="active"
                type="checkbox"
                checked={formData.active}
                onChange={handleChange}
              />
              <label htmlFor="edit-active">Active (visible on portfolio)</label>
            </div>
          </form>
        </div>

        <div className="admin-modal-footer">
          <button className="admin-modal-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="admin-modal-save"
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? <span className="admin-modal-save-saving">Saving</span> : isNewProject ? 'Add Project' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProjectEdit;
