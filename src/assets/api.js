const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}))
    const message = payload.error || `Request failed: ${response.status}`
    throw new Error(message)
  }

  return response.json()
}

export const assetsApi = {
  listAssets: () => request('/api/assets'),
  getAssetBySlug: (slug) => request(`/api/assets/${slug}`),
  getAssetById: (id) => request(`/api/assets/id/${id}`),
  createAsset: (data) =>
    request('/api/assets', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateAsset: (id, data) =>
    request(`/api/assets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteAsset: (id) =>
    request(`/api/assets/${id}`, {
      method: 'DELETE',
    }),
}
