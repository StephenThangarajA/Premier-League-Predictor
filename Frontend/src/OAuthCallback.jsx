import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './utils/AuthContext';
import './style/OAuthCallback.css';

const OAuthCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  useEffect(() => {
    // Parse the URL parameters
    const params = new URLSearchParams(location.search);
    const userParam = params.get('user');

    if (userParam) {
      try {
        // Parse the user data from the URL parameter
        const userData = JSON.parse(decodeURIComponent(userParam));
        
        // Store user data in context
        login(userData);
        
        // Redirect to home page
        navigate('/');
      } catch (error) {
        console.error('Error parsing user data:', error);
        navigate('/login');
      }
    } else {
      // No user data found, redirect to login
      navigate('/login');
    }
  }, [location, login, navigate]);

  return (
    <div className="oauth-callback">
      <div className="loading-spinner">
        <p>Authenticating...</p>
      </div>
    </div>
  );
};

export default OAuthCallback;