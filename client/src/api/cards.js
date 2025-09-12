const API_BASE = import.meta.env?.VITE_API_URL || 'http://localhost:5000/api';

// Interfaces removed - using JavaScript

// Card API functions
export async function getAllCards(params) {
  const query = new URLSearchParams();
  if (params?.status) query.append('status', params.status);
  if (params?.isPublic !== undefined) query.append('isPublic', params.isPublic.toString());
  
  const res = await fetch(`${API_BASE}/cards?${query.toString()}`);
  if (!res.ok) throw new Error(`Get cards failed: ${res.status}`);
  return res.json();
}

export async function getCardById(id) {
  const res = await fetch(`${API_BASE}/cards/${id}`);
  if (!res.ok) throw new Error(`Get card failed: ${res.status}`);
  return res.json();
}

export async function getCardBySubmissionId(submissionId) {
  try {
    const res = await fetch(`${API_BASE}/cards/submission/${submissionId}`);
    if (res.status === 404) {
      return null; // No customized card found (this is normal)
    }
    if (!res.ok) throw new Error(`Get card by submission failed: ${res.status}`);
    const result = await res.json();
    console.log(`✅ API: Found customized card for submission ${submissionId}:`, result._id);
    return result;
  } catch (error) {
    console.error('Error fetching card by submission ID:', error);
    return null;
  }
}

// Submission API functions
export async function getAllSubmissions() {
  const res = await fetch(`${API_BASE}/submissions`);
  if (!res.ok) throw new Error(`Get submissions failed: ${res.status}`);
  return res.json();
}

// Debug function to see all cards
export async function getAllCardsDebug() {
  const res = await fetch(`${API_BASE}/cards`);
  if (!res.ok) throw new Error(`Get cards failed: ${res.status}`);
  return res.json();
}

export async function createCard(payload, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  
  const res = await fetch(`${API_BASE}/cards`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || `Create card failed: ${res.status}`);
  }
  return res.json();
}

export async function updateCard(id, payload, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  
  const res = await fetch(`${API_BASE}/cards/${id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`Update card failed: ${res.status}`);
  return res.json();
}

export async function deleteCard(id, token) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  
  const res = await fetch(`${API_BASE}/cards/${id}`, {
    method: 'DELETE',
    headers
  });
  if (!res.ok) throw new Error(`Delete card failed: ${res.status}`);
  return res.json();
}

export async function toggleCardPublic(id, token) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  
  const res = await fetch(`${API_BASE}/cards/${id}/toggle-public`, {
    method: 'PATCH',
    headers
  });
  if (!res.ok) throw new Error(`Toggle public failed: ${res.status}`);
  return res.json();
}

export async function getCardAnalytics(id, token) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  
  const res = await fetch(`${API_BASE}/cards/${id}/analytics`, {
    method: 'GET',
    headers
  });
  if (!res.ok) throw new Error(`Get analytics failed: ${res.status}`);
  return res.json();
}

// Legacy submission API (for backward compatibility)
export async function createSubmission(payload) {
  return createCard(payload);
}

export async function updateSubmission(id, payload) {
  return updateCard(id, payload);
}

export async function getSubmissionById(id) {
  const result = await getCardById(id);
  return result.card;
}


