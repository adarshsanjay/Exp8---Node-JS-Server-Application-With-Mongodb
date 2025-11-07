import React from 'react';

export default function App() {
  return (
    <main className="container py-5">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title mb-4">Apartment Maintenance Portal</h1>
        <p className="hero-subtitle">
          Streamline your apartment maintenance billing. Manage bills, track payments, and stay on top of your finances with ease.
        </p>
        <div className="d-flex gap-3 justify-content-center flex-wrap mt-4">
          <a href="/login/user" className="btn btn-primary btn-lg px-4 py-3">
            <i className="bi bi-box-arrow-in-right me-2"></i>
            Resident Login
          </a>
          <a href="/register" className="btn btn-outline-light btn-lg px-4 py-3">
            <i className="bi bi-person-plus me-2"></i>
            Register as Resident
          </a>
          <a href="/login/admin" className="btn btn-outline-light btn-lg px-4 py-3">
            <i className="bi bi-shield-lock me-2"></i>
            Admin Login
          </a>
        </div>
      </div>

      {/* Features Section */}
      <div className="row g-4 mt-5">
        <div className="col-md-4">
          <div className="feature-card">
            <div className="feature-icon">🏠</div>
            <h4 className="mb-3">Apartment Management</h4>
            <p className="muted">
              View your apartment details, track occupancy, and manage resident information all in one place.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h4 className="mb-3">Bill Management</h4>
            <p className="muted">
              Create and manage maintenance bills with detailed breakdowns of charges including water, electricity, and parking.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h4 className="mb-3">Payment Tracking</h4>
            <p className="muted">
              Make payments online, track payment history, and receive instant updates on bill status and due dates.
            </p>
          </div>
        </div>
      </div>

    </main>
  );
}


