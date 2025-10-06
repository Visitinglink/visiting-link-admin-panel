const API_BASE = import.meta.env?.VITE_API_URL || 'http://localhost:5000/api';

// Interfaces removed - using JavaScript

// Login with admin credentials
export async function adminLogin(username, password) {
  const res = await fetch(`${API_BASE}/auth/admin-login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  });
  
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Login failed');
  }
  
  return res.json();
}

// Store auth data in localStorage
export function setAuthData(authData) {
  localStorage.setItem('auth', JSON.stringify(authData));
  localStorage.setItem('adminToken', authData.token);
}

// Get auth data from localStorage
export function getAuthData() {
  const authStr = localStorage.getItem('auth');
  if (!authStr) return null;
  
  try {
    const authData = JSON.parse(authStr);
    return {
      isAuthenticated: true,
      token: authData.token,
      user: authData.user
    };
  } catch {
    return null;
  }
}

// Clear auth data
export function clearAuthData() {
  localStorage.removeItem('auth');
  localStorage.removeItem('adminToken');
}

// Get auth token
export function getAuthToken() {
  const authData = getAuthData();
  return authData?.token || null;
}

// Helper function for authenticated API calls
export async function authenticatedFetch(endpoint, options = {}) {
  const token = getAuthToken();
  const url = `${API_BASE}${endpoint}`;

  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;

  const headers = {
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options.headers
  };
  if (!isFormData && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const config = {
    ...options,
    headers
  };

  console.log(`Authenticated API call to: ${url}`);
  
  const response = await fetch(url, config);
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    console.error(`API Error - Status: ${response.status}`, error);
    console.error(`API Error - URL: ${url}`);
    console.error(`API Error - Config:`, config);
    throw new Error(error.error || `Request failed: ${response.status}`);
  }

  return response.json();
}