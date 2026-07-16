import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../../api/client';

/**
 * ProtectedRoute component.
 * Checks if the user is authenticated and redirects to /admin/login if not.
 */
const ProtectedRoute = ({ children }) => {
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    // Check local storage first for quick pass
    const authed = isAuthenticated();
    setAuthenticated(authed);
    setChecking(false);
  }, []);

  if (checking) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#f5f7fa',
        color: '#888888',
        fontSize: '1rem',
      }}>
        Checking authentication...
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
