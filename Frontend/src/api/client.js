/**
 * API Client for communicating with the Spring Boot backend.
 *
 * Base URL defaults to http://localhost:8080.
 * In production, set the VITE_API_URL environment variable.
 */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

/**
 * Get the stored JWT token from localStorage.
 */
function getToken() {
  return localStorage.getItem('admin_token');
}

/**
 * Store the JWT token in localStorage.
 */
export function setToken(token) {
  localStorage.setItem('admin_token', token);
}

/**
 * Remove the JWT token from localStorage (logout).
 */
export function clearToken() {
  localStorage.removeItem('admin_token');
}

/**
 * Check if the user is authenticated (has a valid-looking token).
 */
export function isAuthenticated() {
  const token = getToken();
  if (!token) return false;

  // Basic check: try to decode the JWT payload to see if it's expired
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const now = Date.now() / 1000;
    return payload.exp > now;
  } catch {
    return false;
  }
}

/**
 * Build fetch headers with optional JWT auth.
 */
function buildHeaders(auth = false) {
  const headers = {};
  if (auth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return headers;
}

/**
 * Handle fetch response and parse JSON.
 */
async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    const validationMessage = data.errors
      ? Object.values(data.errors).join(', ')
      : null;
    const error = new Error(data.error || data.message || validationMessage || 'Request failed');
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
}

/**
 * Verify that the stored JWT token is still valid with the server.
 */
export async function verifyToken() {
  const token = getToken();
  if (!token) return false;
  try {
    const response = await fetch(`${API_BASE}/api/auth/verify`, {
      method: 'POST',
      headers: { ...buildHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });
    const data = await response.json();
    return data.valid === true;
  } catch {
    return false;
  }
}

// ===================== Auth API =====================

/**
 * Login with the admin password.
 * Returns { token, message } on success.
 */
export async function login(password) {
  const response = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { ...buildHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return handleResponse(response);
}

// ===================== Projects API (Public) =====================

/**
 * Fetch all active projects (public endpoint).
 */
export async function fetchProjects() {
  const response = await fetch(`${API_BASE}/api/projects`, {
    method: 'GET',
    headers: buildHeaders(),
  });
  return handleResponse(response);
}

// ===================== Projects API (Admin - requires JWT) =====================

/**
 * Fetch all projects including inactive ones (admin endpoint).
 */
export async function fetchAdminProjects() {
  const response = await fetch(`${API_BASE}/api/admin/projects`, {
    method: 'GET',
    headers: buildHeaders(true),
  });
  return handleResponse(response);
}

/**
 * Fetch a single project by ID (admin endpoint).
 */
export async function fetchAdminProject(id) {
  const response = await fetch(`${API_BASE}/api/admin/projects/${id}`, {
    method: 'GET',
    headers: buildHeaders(true),
  });
  return handleResponse(response);
}

/**
 * Update a project (admin endpoint).
 */
export async function updateProject(id, projectData) {
  const body = toProjectFormData(projectData);
  const response = await fetch(`${API_BASE}/api/admin/projects/${id}`, {
    method: 'PUT',
    headers: buildHeaders(true),
    body,
  });
  return handleResponse(response);
}

/**
 * Create a new project (admin endpoint).
 */
export async function createProject(projectData) {
  const body = toProjectFormData(projectData);
  const response = await fetch(`${API_BASE}/api/admin/projects`, {
    method: 'POST',
    headers: buildHeaders(true),
    body,
  });
  return handleResponse(response);
}

/**
 * Delete a project (admin endpoint).
 */
export async function deleteProject(id) {
  const response = await fetch(`${API_BASE}/api/admin/projects/${id}`, {
    method: 'DELETE',
    headers: buildHeaders(true),
  });
  return handleResponse(response);
}

function toProjectFormData(projectData) {
  const formData = new FormData();
  formData.append('title', projectData.title ?? '');
  formData.append('description', projectData.description ?? '');
  formData.append('siteUrl', projectData.siteUrl ?? '');
  formData.append('codeUrl', projectData.codeUrl ?? '');
  formData.append('active', String(projectData.active ?? true));

  if (projectData.displayOrder !== '' && projectData.displayOrder !== null && projectData.displayOrder !== undefined) {
    formData.append('displayOrder', String(projectData.displayOrder));
  }

  if (projectData.readmeContent) {
    formData.append('readmeContent', projectData.readmeContent);
  }

  if (projectData.imageFile instanceof File) {
    formData.append('image', projectData.imageFile);
  }

  return formData;
}

// ===================== About API =====================

/**
 * Fetch About details.
 */
export async function fetchAbout() {
  const response = await fetch(`${API_BASE}/api/about`, {
    method: 'GET',
    headers: buildHeaders(),
  });
  return handleResponse(response);
}

/**
 * Update About details (admin endpoint).
 */
export async function updateAbout(aboutData) {
  const response = await fetch(`${API_BASE}/api/admin/about`, {
    method: 'PUT',
    headers: { ...buildHeaders(true), 'Content-Type': 'application/json' },
    body: JSON.stringify(aboutData),
  });
  return handleResponse(response);
}

// ===================== Services API =====================

/**
 * Fetch all services (public endpoint).
 */
export async function fetchServices() {
  const response = await fetch(`${API_BASE}/api/services`, {
    method: 'GET',
    headers: buildHeaders(),
  });
  return handleResponse(response);
}

/**
 * Create a new service (admin endpoint).
 */
export async function createService(serviceData) {
  const response = await fetch(`${API_BASE}/api/admin/services`, {
    method: 'POST',
    headers: { ...buildHeaders(true), 'Content-Type': 'application/json' },
    body: JSON.stringify(serviceData),
  });
  return handleResponse(response);
}

/**
 * Update a service (admin endpoint).
 */
export async function updateService(id, serviceData) {
  const response = await fetch(`${API_BASE}/api/admin/services/${id}`, {
    method: 'PUT',
    headers: { ...buildHeaders(true), 'Content-Type': 'application/json' },
    body: JSON.stringify(serviceData),
  });
  return handleResponse(response);
}

/**
 * Delete a service (admin endpoint).
 */
export async function deleteService(id) {
  const response = await fetch(`${API_BASE}/api/admin/services/${id}`, {
    method: 'DELETE',
    headers: buildHeaders(true),
  });
  return handleResponse(response);
}

// ===================== Contact Info API =====================

/**
 * Fetch Contact details.
 */
export async function fetchContact() {
  const response = await fetch(`${API_BASE}/api/contact`, {
    method: 'GET',
    headers: buildHeaders(),
  });
  return handleResponse(response);
}

/**
 * Update Contact details (admin endpoint).
 */
export async function updateContact(contactData) {
  const response = await fetch(`${API_BASE}/api/admin/contact`, {
    method: 'PUT',
    headers: { ...buildHeaders(true), 'Content-Type': 'application/json' },
    body: JSON.stringify(contactData),
  });
  return handleResponse(response);
}
