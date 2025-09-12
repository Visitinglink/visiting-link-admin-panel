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
}

// Get auth token
export function getAuthToken() {
  const authData = getAuthData();
  return authData?.token || null;
}
