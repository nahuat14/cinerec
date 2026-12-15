const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

async function request(path, options = {}) {
  const { method = 'GET', body, headers = {}, signal } = options

  const response = await fetch(`${API_URL}${path}`, {
    method,
    signal,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    let message = `Error ${response.status} al consumir la API`
    try {
      const data = await response.json()
      if (data?.message) message = data.message
    } catch {
      // La respuesta de error no contiene JSON válido.
    }
    throw new Error(message)
  }

  if (response.status === 204) return null
  return response.json()
}

export const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => request(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options) => request(path, { ...options, method: 'PATCH', body }),
  delete: (path, options) => request(path, { ...options, method: 'DELETE' }),
}

export const endpoints = {
  movies: '/movies',
  movieById: (id) => `/movies/${id}`,
  schedules: '/schedules',
  concessions: '/concessions',
  reservations: '/reservations',
}

export default api
