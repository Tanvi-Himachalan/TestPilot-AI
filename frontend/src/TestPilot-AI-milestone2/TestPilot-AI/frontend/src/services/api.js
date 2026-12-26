import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 60000 })
const data = (request) => request.then((r) => r.data)

export const getHealth = () => data(api.get('/health'))
export const getSummary = () => data(api.get('/dashboard/summary'))
export const getTests = () => data(api.get('/tests'))
export const generateTests = (requirement) => data(api.post('/tests/generate', { requirement }))
export const runTests = (ids) => data(api.post('/tests/run', { ids }))
export const getAnomalies = () => data(api.get('/sensors/anomalies'))
export const analyzeSensors = () => data(api.post('/sensors/analyze'))
export const analyzeLog = (file) => {
  const form = new FormData()
  form.append('file', file)
  return data(api.post('/logs/analyze', form))
}

export const errorMessage = (e) => {
  if (!e.response) return 'Cannot reach the backend. Check that Flask is running.'
  if (e.response.status === 404) return 'This backend feature is not built yet.'
  return e.response.data?.error || 'The request failed. Check the Flask terminal.'
}
