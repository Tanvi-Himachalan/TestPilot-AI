import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 60000 })
const data = (request) => request.then((r) => r.data)

export const getHealth = () => data(api.get('/health'))
export const getSummary = () => data(api.get('/dashboard/summary'))
export const getInsights = () => data(api.post('/dashboard/insights'))
export const getHistory = () => data(api.get('/tests/history'))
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
  const message = e.response?.data?.error
  // With Flask stopped, the Vite proxy answers with a 5xx that has no error message
  if (!e.response || (e.response.status >= 500 && !message)) return 'Cannot reach the backend. Check that Flask is running.'
  return message || 'The request failed. Check the Flask terminal.'
}
