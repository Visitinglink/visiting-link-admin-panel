import { authenticatedFetch } from './auth.js';

export async function listMedia(params = {}) {
  const query = new URLSearchParams();
  if (params.type) query.append('type', params.type);
  if (params.q) query.append('q', params.q);
  if (params.folder) query.append('folder', params.folder);
  const qs = query.toString();
  return authenticatedFetch(`/media${qs ? `?${qs}` : ''}`);
}

export async function deleteMedia(id) {
  return authenticatedFetch(`/media/${id}`, { method: 'DELETE' });
}

export async function uploadMedia({ file, type, customFolder }) {
  const form = new FormData();
  form.append('file', file);
  form.append('type', type);
  if (customFolder) form.append('customFolder', customFolder);
  return authenticatedFetch(`/media/upload`, {
    method: 'POST',
    body: form,
    headers: {} // let browser set multipart boundary
  });
}


