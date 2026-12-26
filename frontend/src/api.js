const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  })
  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const body = await response.json()
      message = body.detail || body.message || message
      if (body.errors) message += `: ${Object.values(body.errors).join(', ')}`
    } catch { /* Keep status message when response has no JSON body. */ }
    throw new Error(message)
  }
  if (response.status === 204) return null
  return response.json()
}

export const candidatesApi = {
  list: (params) => request(`/candidates?${new URLSearchParams(params)}`),
  create: (candidate) => request('/candidates', { method: 'POST', body: JSON.stringify(candidate) }),
  update: (id, candidate) => request(`/candidates/${id}`, { method: 'PUT', body: JSON.stringify(candidate) }),
  remove: (id) => request(`/candidates/${id}`, { method: 'DELETE' }),
}
