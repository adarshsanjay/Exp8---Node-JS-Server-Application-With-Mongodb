const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
}

// Auth API
export const authAPI = {
  login: async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    return data;
  },
  register: async (userData) => {
    const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    return data;
  },
  getMe: async () => {
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to get user');
    return data;
  }
};

// Apartment API
export const apartmentAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/api/apartments`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch apartments');
    return data;
  },
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/api/apartments/${id}`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch apartment');
    return data;
  },
  create: async (apartmentData) => {
    const res = await fetch(`${API_BASE_URL}/api/apartments`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(apartmentData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create apartment');
    return data;
  },
  update: async (id, apartmentData) => {
    const res = await fetch(`${API_BASE_URL}/api/apartments/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(apartmentData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update apartment');
    return data;
  },
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/api/apartments/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete apartment');
    return data;
  },
  assignResident: async (id, residentId) => {
    const res = await fetch(`${API_BASE_URL}/api/apartments/${id}/assign-resident`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ residentId })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to assign resident');
    return data;
  }
};

// Bill API
export const billAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/api/bills`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch bills');
    return data;
  },
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/api/bills/${id}`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch bill');
    return data;
  },
  create: async (billData) => {
    const res = await fetch(`${API_BASE_URL}/api/bills`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(billData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create bill');
    return data;
  },
  update: async (id, billData) => {
    const res = await fetch(`${API_BASE_URL}/api/bills/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(billData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update bill');
    return data;
  },
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/api/bills/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete bill');
    return data;
  }
};

// Payment API
export const paymentAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/api/payments`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch payments');
    return data;
  },
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/api/payments/${id}`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch payment');
    return data;
  },
  create: async (paymentData) => {
    const res = await fetch(`${API_BASE_URL}/api/payments`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(paymentData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create payment');
    return data;
  },
  update: async (id, paymentData) => {
    const res = await fetch(`${API_BASE_URL}/api/payments/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(paymentData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update payment');
    return data;
  },
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/api/payments/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete payment');
    return data;
  }
};

// Admin API (for user management)
export const adminAPI = {
  getUsers: async () => {
    const res = await fetch(`${API_BASE_URL}/api/admin/users`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch users');
    return data;
  },
  createUser: async (userData) => {
    const res = await fetch(`${API_BASE_URL}/api/admin/users`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create user');
    return data;
  }
};

export default API_BASE_URL;
