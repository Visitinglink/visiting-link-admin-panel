import { authenticatedFetch } from './auth.js';

export async function getAllUsers() {
  const res = await authenticatedFetch('/users');
  // API may return { data: { users: [...] }} or { users: [...] } or array
  if (Array.isArray(res)) return res;
  if (Array.isArray(res.users)) return res.users;
  if (res?.data?.users && Array.isArray(res.data.users)) return res.data.users;
  // Fallback: if response is an object with length-like field
  return res?.data || res?.users || [];
}


