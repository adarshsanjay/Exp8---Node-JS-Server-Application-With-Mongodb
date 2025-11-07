import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  async function submit(e){
    e.preventDefault(); setMessage('');
    try{
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form)});
      const data = await res.json();
      if(!res.ok) throw new Error(data.message || 'Failed to register');
      // Save token and user, go to client dashboard
      if (data.token && data.user) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/client', { replace: true });
        return;
      }
      setMessage('Registered successfully.');
      setForm({ name:'', email:'', password:'', phone:''});
    }catch(err){ setMessage(err.message); }
  }
  return (
    <main className="container py-5" style={{ maxWidth: 560 }}>
      <div className="text-center mb-4">
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✨</div>
        <h1 className="page-title mb-2">Create Your Account</h1>
        <p className="muted">Register as a new resident</p>
      </div>
      <div className="card card-shadow">
        <div className="card-body p-4">
          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input 
                className="form-control" 
                value={form.name} 
                onChange={e=>setForm({...form, name:e.target.value})}
                placeholder="John Doe"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input 
                type="email"
                className="form-control" 
                value={form.email} 
                onChange={e=>setForm({...form, email:e.target.value})}
                placeholder="john@example.com"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-control" 
                value={form.password} 
                onChange={e=>setForm({...form, password:e.target.value})}
                placeholder="Minimum 6 characters"
                required
                minLength={6}
              />
              <div className="form-text">Minimum 6 characters. Use letters and numbers for better security.</div>
            </div>
            <div className="mb-4">
              <label className="form-label">Phone Number</label>
              <input 
                type="tel"
                className="form-control" 
                value={form.phone} 
                onChange={e=>setForm({...form, phone:e.target.value})}
                placeholder="+1234567890"
              />
            </div>
            <button className="btn btn-success w-100 py-2" type="submit">
              Create Account
            </button>
          </form>
          {message && (
            <div className={`alert ${message.includes('success') || message.includes('Registered') ? 'alert-success' : 'alert-danger'} mt-3`}>
              {message}
            </div>
          )}
          <div className="text-center mt-3">
            <a href="/login/user" className="text-decoration-none">Already have an account? Login</a>
            <span className="mx-2 muted">|</span>
            <a href="/" className="text-decoration-none muted">← Back to Home</a>
          </div>
        </div>
      </div>
    </main>
  );
}


