import axios from 'axios';

export const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const employeeAPI = {
  // Get all employees with optional filters
  getEmployees: (params = {}) => api.get('/employees', { params }),
  
  // Get employee by ID
  getEmployee: (id) => api.get(`/employees/${id}`),
  
  // Create new employee
  createEmployee: (data) => api.post('/employees', data),
  
  // Update employee
  updateEmployee: (id, data) => api.put(`/employees/${id}`, data),
  
  // Delete employee
  deleteEmployee: (id) => api.delete(`/employees/${id}`),
  
  // Get statistics - FIXED: Changed from /stats/overview to /stats
  getStats: () => api.get('/employees/stats'),
};

export default employeeAPI;