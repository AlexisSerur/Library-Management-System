const API_URL = 'http://localhost:5000/api';

/**
 * Get auth token from localStorage
 */
const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Generic API request handler
 */
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Auth API
export const authAPI = {
  login: (credentials) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  getCurrentUser: () => apiRequest('/auth/me'),
};

// Users API
export const usersAPI = {
  getAll: () => apiRequest('/users'),

  create: (userData) =>
    apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  update: (id, userData) =>
    apiRequest(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),

  delete: (id) =>
    apiRequest(`/users/${id}`, {
      method: 'DELETE',
    }),
};

// Books API
export const booksAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/books${query ? `?${query}` : ''}`);
  },

  getById: (id) => apiRequest(`/books/${id}`),

  create: (bookData) =>
    apiRequest('/books', {
      method: 'POST',
      body: JSON.stringify(bookData),
    }),

  update: (id, bookData) =>
    apiRequest(`/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookData),
    }),

  delete: (id) =>
    apiRequest(`/books/${id}`, {
      method: 'DELETE',
    }),
};

// Customers API
export const customersAPI = {
  getAll: () => apiRequest('/customers'),

  getById: (id) => apiRequest(`/customers/${id}`),

  create: (customerData) =>
    apiRequest('/customers', {
      method: 'POST',
      body: JSON.stringify(customerData),
    }),

  update: (id, customerData) =>
    apiRequest(`/customers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(customerData),
    }),

  delete: (id) =>
    apiRequest(`/customers/${id}`, {
      method: 'DELETE',
    }),
};

// Borrows API
export const borrowsAPI = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiRequest(`/borrows${query ? `?${query}` : ''}`);
  },

  create: (borrowData) =>
    apiRequest('/borrows', {
      method: 'POST',
      body: JSON.stringify(borrowData),
    }),

  returnBook: (id) =>
    apiRequest(`/borrows/${id}/return`, {
      method: 'POST',
    }),
};