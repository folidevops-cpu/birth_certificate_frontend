import axios from 'axios'

export async function login(username: string, password: string) {
  return axios.post('/token', new URLSearchParams({ username, password }))
}

export async function register(username: string, password: string, role: string, token: string) {
  return axios.post('/api/users/', { username, password, role }, {
    headers: { Authorization: `Bearer ${token}` }
  })
}

export function logout() {
  localStorage.removeItem('token')
}

export async function getProfile(token: string) {
  return axios.get('/api/profile', {
    headers: { Authorization: `Bearer ${token}` }
  })
}
