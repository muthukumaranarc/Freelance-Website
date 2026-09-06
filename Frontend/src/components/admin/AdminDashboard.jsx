import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAdminProjects, deleteProject, clearToken, isAuthenticated } from '../../api/client';
import AdminProjectEdit from './AdminProjectEdit';
import AdminAboutEdit from './AdminAboutEdit';
import AdminServicesEdit from './AdminServicesEdit';
import AdminContactEdit from './AdminContactEdit';
import './AdminDashboard.css';

const SIDEBAR_ITEMS = [
  { id: 'projects', label: 'Projects', icon: 'folder' },
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'services', label: 'Services', icon: 'briefcase' },
  { id: 'reviews', label: 'Reviews', icon: 'star', disabled: true, soon: true },
  { id: 'contact', label: 'Contact Links', icon: 'mail' },
];

const SidebarIcon = ({ icon }) => {
  const icons = {
    folder: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" /></svg>,
    user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
    briefcase: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
    star: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
    mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
  };
  return icons[icon] || null;
};

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState(null);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated()) {
      navigate('/admin/login');
      return;
    }
    loadProjects();
  }, []); // eslint-disable-line

  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminProjects();
      setProjects(data);
    } catch (err) {
      if (err.status === 401) {
        clearToken();
        navigate('/admin/login');
      } else {
        showNotification('Failed to load projects. Is the backend running?', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleLogout = () => {
    clearToken();
    navigate('/admin/login');
  };

  const handleEdit = (project) => {
    setEditingProject(project);
  };

  const handleAdd = () => {
    setEditingProject({});
  };

  const handleSave = (savedProject, isNewProject) => {
    setProjects((prev) => {
      if (isNewProject) {
        return [...prev, savedProject].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
      }
      return prev.map((p) => (p.id === savedProject.id ? savedProject : p));
    });
    setEditingProject(null);
    showNotification(isNewProject ? 'Project added successfully!' : 'Project updated successfully!', 'success');
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;

    try {
      await deleteProject(project.id);
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      showNotification('Project deleted successfully!', 'success');
    } catch (err) {
      if (err.status === 401) {
        clearToken();
        navigate('/admin/login');
      } else {
        showNotification(err.message || 'Failed to delete project', 'error');
      }
    }
  };

  const handleCloseEdit = () => {
    setEditingProject(null);
  };

  return (
    <div className="admin-dashboard">
      {/* Top Navigation */}
      <nav className="admin-dash-nav">
        <div className="admin-dash-nav-left">
          <div className="admin-dash-nav-logo">A</div>
          <h1 className="admin-dash-nav-title">Admin Panel</h1>
        </div>
        <div className="admin-dash-nav-right">
          <a href="/" className="admin-dash-view-site" target="_blank" rel="noopener noreferrer">
            View Site
          </a>
          <button className="admin-dash-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* Notification */}
      {notification && (
        <div
          className="admin-notification"
          style={{
            padding: '12px 24px',
            background: notification.type === 'error' ? '#fff0ee' : '#e8f5e9',
            color: notification.type === 'error' ? '#d14233' : '#2e7d32',
            fontWeight: 700,
            fontSize: '0.9rem',
            textAlign: 'center',
            borderBottom: `1px solid ${notification.type === 'error' ? '#ffc5c0' : '#c8e6c9'}`,
          }}
        >
          {notification.message}
        </div>
      )}

      {/* Body */}
      <div className="admin-dash-body">
        <div className="admin-dash-header">
          <div>
            <h2>
              {activeSection === 'projects' && 'Projects'}
              {activeSection === 'about' && 'About Section'}
              {activeSection === 'services' && 'Services'}
              {activeSection === 'reviews' && 'Reviews'}
              {activeSection === 'contact' && 'Contact Links'}
            </h2>
            {activeSection === 'projects' && (
              <span>{projects.length} project{projects.length !== 1 ? 's' : ''}</span>
            )}
          </div>
          {activeSection === 'projects' && (
            <button className="admin-project-add-btn" onClick={handleAdd}>
              Add Project
            </button>
          )}
        </div>

        <div className="admin-dash-layout">
          {/* Sidebar */}
          <aside className="admin-dash-sidebar">
            <div className="admin-dash-sidebar-header">Navigation</div>
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`admin-dash-sidebar-item ${activeSection === item.id ? 'active' : ''} ${item.disabled ? 'disabled' : ''}`}
                onClick={() => !item.disabled && setActiveSection(item.id)}
                disabled={item.disabled}
                style={item.disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
                title={item.soon ? 'Coming soon' : item.label}
              >
                <SidebarIcon icon={item.icon} />
                {item.label}
                {item.soon && (
                  <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: '#ff9800', fontWeight: 800, textTransform: 'uppercase' }}>
                    Soon
                  </span>
                )}
              </button>
            ))}
          </aside>

          {/* Main Content */}
          <main className="admin-dash-content">
            {activeSection === 'projects' && (
              <>
                {loading ? (
                  <div className="admin-dash-loading">Loading projects</div>
                ) : projects.length === 0 ? (
                  <div className="admin-dash-empty">
                    <h3>No projects yet</h3>
                    <p>Projects will appear here once they are added to the database.</p>
                    <button className="admin-project-add-btn admin-project-empty-add" onClick={handleAdd}>
                      Add Project
                    </button>
                  </div>
                ) : (
                  <div className="admin-project-list">
                    {projects.map((project) => (
                      <div key={project.id} className="admin-project-card" onClick={() => handleEdit(project)}>
                        <img
                          src={project.image || '/logo.webp'}
                          loading="lazy"
                          decoding="async"
                          alt={project.title}
                          className="admin-project-thumb"
                          onError={(e) => { e.target.src = '/logo.webp'; }}
                        />
                        <div className="admin-project-info">
                          <h4>{project.title}</h4>
                          <p>{project.description}</p>
                        </div>
                        <button
                          className="admin-project-edit-btn"
                          onClick={(e) => { e.stopPropagation(); handleEdit(project); }}
                        >
                          Edit
                        </button>
                        <button
                          className="admin-project-delete-btn"
                          onClick={(e) => { e.stopPropagation(); handleDelete(project); }}
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* About Section */}
            {activeSection === 'about' && (
              <AdminAboutEdit onError={(msg) => showNotification(msg, 'error')} />
            )}

            {/* Services Section */}
            {activeSection === 'services' && (
              <AdminServicesEdit onError={(msg) => showNotification(msg, 'error')} />
            )}

            {/* Reviews Placeholder */}
            {activeSection === 'reviews' && (
              <div className="admin-dash-empty">
                <h3>Coming Soon</h3>
                <p>Reviews management is under development.</p>
              </div>
            )}

            {/* Contact Links Section */}
            {activeSection === 'contact' && (
              <AdminContactEdit onError={(msg) => showNotification(msg, 'error')} />
            )}
          </main>
        </div>
      </div>

      {/* Edit Modal */}
      {editingProject && (
        <AdminProjectEdit
          project={editingProject}
          onSave={handleSave}
          onClose={handleCloseEdit}
          onError={(msg) => showNotification(msg, 'error')}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
