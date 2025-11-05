import { api } from 'boot/axios'

// Modo mock si el baseURL es el placeholder por defecto o está vacío
const USE_MOCK = !api?.defaults?.baseURL || /api\.example\.com/.test(api.defaults.baseURL || '')

export async function login(email, password) {
  if (USE_MOCK) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) resolve({ token: 'mock-token', user: { email } })
        else reject(new Error('Credenciales inválidas'))
      }, 500)
    })
  }
  const { data } = await api.post('/auth/login', { email, password })
  return data
}

export async function signup(payload) {
  if (USE_MOCK) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (payload?.email && payload?.password) resolve({ ok: true })
        else reject(new Error('Datos incompletos'))
      }, 500)
    })
  }
  const { data } = await api.post('/auth/register', payload)
  return data
}
