import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:5000/api' })

export const getOrders = () => api.get('/orders').then(r => r.data)
export const getOrder = (id) => api.get(`/orders/${id}`).then(r => r.data)
export const createOrder = (data) => api.post('/orders', data).then(r => r.data)
export const updateOrder = (id, data) => api.put(`/orders/${id}`, data).then(r => r.data)
export const deleteOrder = (id) => api.delete(`/orders/${id}`).then(r => r.data)
