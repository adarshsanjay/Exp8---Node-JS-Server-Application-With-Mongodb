import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Admin@123');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Clear any stale session that could cause malformed token issues
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';
      console.log("Trying to log in via:", `${API_BASE_URL}/api/auth/login`);
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: (email || '').trim().toLowerCase(), password: (password || '').trim() })
      });
      const data = await res.json().catch(()=>({}));
      if (!res.ok) throw new Error(data.message || 'Login failed');
      if (data.user?.role !== 'admin') throw new Error('Not an admin account');
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setMessage('Admin login successful');
      navigate('/admin', { replace: true });
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <main className="container py-5" style={{ maxWidth: 520 }}>
      <div className="text-center mb-4">
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👑</div>
        <h1 className="page-title mb-2">Admin Login</h1>
        <p className="muted">Access the admin dashboard</p>
      </div>
      <div className="card card-shadow">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input 
                type="email"
                className="form-control" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-control" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            <button className="btn btn-primary w-100 py-2" type="submit">
              Login as Admin
            </button>
          </form>
          {message && (
            <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mt-3`}>
              {message}
            </div>
          )}
          <div className="text-center mt-3">
            <a href="/" className="text-decoration-none muted">← Back to Home</a>
          </div>
        </div>
      </div>
    </main>
  );
}


