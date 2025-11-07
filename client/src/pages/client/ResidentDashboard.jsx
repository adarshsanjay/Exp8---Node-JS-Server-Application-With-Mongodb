import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { apartmentAPI, billAPI, paymentAPI } from '../../api';

function MyBills() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBills();
  }, []);

  async function loadBills() {
    try {
      setLoading(true);
      const data = await billAPI.getAll();
      setBills(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 muted">Loading bills...</p>
    </div>
  );
  if (error) return <div className="alert alert-danger">{error}</div>;

  const pendingBills = bills.filter(b => b.status === 'pending');
  const paidBills = bills.filter(b => b.status === 'paid');
  const overdueBills = bills.filter(b => b.status === 'overdue');
  const totalPending = pendingBills.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">My Bills</h3>
        <div className="d-flex gap-2">
          <span className="badge bg-warning">{pendingBills.length} Pending</span>
          <span className="badge bg-success">{paidBills.length} Paid</span>
          {overdueBills.length > 0 && <span className="badge bg-danger">{overdueBills.length} Overdue</span>}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="stats-card">
            <div className="stats-label">Total Pending</div>
            <div className="stats-value">₹{totalPending.toFixed(2)}</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stats-card">
            <div className="stats-label">Total Bills</div>
            <div className="stats-value" style={{ color: 'var(--info-color)' }}>{bills.length}</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stats-card">
            <div className="stats-label">Paid Bills</div>
            <div className="stats-value" style={{ color: 'var(--success-color)' }}>{paidBills.length}</div>
          </div>
        </div>
      </div>

      {bills.length === 0 ? (
        <div className="alert alert-info">
          <strong>No bills found.</strong> Your bills will appear here once they are generated.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Bill Number</th>
                <th>Month/Year</th>
                <th>Apartment</th>
                <th>Total Amount</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bills.map(bill => (
                <tr key={bill._id}>
                  <td><strong>{bill.billNumber}</strong></td>
                  <td>{bill.month} / {bill.year}</td>
                  <td>
                    <span className="badge bg-primary">#{bill.apartment?.apartmentNumber || 'N/A'}</span>
                  </td>
                  <td><strong>₹{bill.totalAmount?.toFixed(2)}</strong></td>
                  <td>{new Date(bill.dueDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${
                      bill.status === 'paid' ? 'bg-success' :
                      bill.status === 'overdue' ? 'bg-danger' : 'bg-warning'
                    }`}>
                      {bill.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {bill.status !== 'paid' && (
                      <Link to={`/client/payments/new?billId=${bill._id}`} className="btn btn-sm btn-primary">
                        Pay Now
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function MyPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPayments();
  }, []);

  async function loadPayments() {
    try {
      setLoading(true);
      const data = await paymentAPI.getAll();
      setPayments(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 muted">Loading payments...</p>
    </div>
  );
  if (error) return <div className="alert alert-danger">{error}</div>;

  const totalPaid = payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">My Payments</h3>
        <div className="stats-card" style={{ padding: '0.75rem 1.5rem' }}>
          <span className="stats-label">Total Paid: </span>
          <span className="stats-value" style={{ fontSize: '1.5rem', color: 'var(--success-color)' }}>
            ₹{totalPaid.toFixed(2)}
          </span>
        </div>
      </div>

      {payments.length === 0 ? (
        <div className="alert alert-info">
          <strong>No payments found.</strong> Your payment history will appear here once you make a payment.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Payment Number</th>
                <th>Bill Number</th>
                <th>Amount</th>
                <th>Payment Date</th>
                <th>Method</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(payment => (
                <tr key={payment._id}>
                  <td><strong>{payment.paymentNumber}</strong></td>
                  <td>{payment.bill?.billNumber || 'N/A'}</td>
                  <td><strong>₹{payment.amount?.toFixed(2)}</strong></td>
                  <td>{new Date(payment.paymentDate).toLocaleDateString()}</td>
                  <td>
                    <span className="badge bg-primary">{payment.paymentMethod.replace('_', ' ').toUpperCase()}</span>
                  </td>
                  <td>
                    <span className={`badge ${
                      payment.status === 'completed' ? 'bg-success' :
                      payment.status === 'failed' ? 'bg-danger' : 'bg-warning'
                    }`}>
                      {payment.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function MakePayment() {
  const [bills, setBills] = useState([]);
  const [form, setForm] = useState({
    billId: '',
    amount: '',
    paymentDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'online',
    transactionId: '',
    notes: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBills();
    const urlParams = new URLSearchParams(window.location.search);
    const billId = urlParams.get('billId');
    if (billId) {
      setForm(prev => ({ ...prev, billId }));
    }
  }, []);

  async function loadBills() {
    try {
      const data = await billAPI.getAll();
      const unpaidBills = data.filter(b => b.status !== 'paid');
      setBills(unpaidBills);
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      await paymentAPI.create({
        billId: form.billId,
        amount: parseFloat(form.amount),
        paymentDate: form.paymentDate,
        paymentMethod: form.paymentMethod,
        transactionId: form.transactionId || undefined,
        notes: form.notes || undefined
      });
      setMessage('Payment recorded successfully!');
      setForm({
        billId: '',
        amount: '',
        paymentDate: new Date().toISOString().split('T')[0],
        paymentMethod: 'online',
        transactionId: '',
        notes: ''
      });
      setTimeout(() => {
        window.location.href = '/client/payments';
      }, 1500);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  const selectedBill = bills.find(b => b._id === form.billId);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Make Payment</h3>
        {selectedBill && (
          <div className="alert alert-info mb-0" style={{ padding: '0.75rem 1rem' }}>
            <strong>Bill Total:</strong> ₹{selectedBill.totalAmount?.toFixed(2)}
          </div>
        )}
      </div>
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Select Bill</label>
          <select
            className="form-select"
            value={form.billId}
            onChange={(e) => {
              const bill = bills.find(b => b._id === e.target.value);
              setForm({
                ...form,
                billId: e.target.value,
                amount: bill ? bill.totalAmount.toString() : ''
              });
            }}
            required
          >
            <option value="">Select a bill</option>
            {bills.map(bill => (
              <option key={bill._id} value={bill._id}>
                {bill.billNumber} - {bill.month}/{bill.year} - ₹{bill.totalAmount?.toFixed(2)}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label">Amount (₹)</label>
          <input
            type="number"
            className="form-control"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
            min="0"
            step="0.01"
          />
          {selectedBill && (
            <div className="form-text">
              Bill Total: ₹{selectedBill.totalAmount?.toFixed(2)}
            </div>
          )}
        </div>
        <div className="col-md-6">
          <label className="form-label">Payment Date</label>
          <input
            type="date"
            className="form-control"
            value={form.paymentDate}
            onChange={(e) => setForm({ ...form, paymentDate: e.target.value })}
            required
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Payment Method</label>
          <select
            className="form-select"
            value={form.paymentMethod}
            onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
            required
          >
            <option value="cash">Cash</option>
            <option value="bank_transfer">Bank Transfer</option>
            <option value="cheque">Cheque</option>
            <option value="online">Online</option>
            <option value="upi">UPI</option>
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label">Transaction ID (Optional)</label>
          <input
            type="text"
            className="form-control"
            value={form.transactionId}
            onChange={(e) => setForm({ ...form, transactionId: e.target.value })}
            placeholder="Enter transaction ID if applicable"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Notes (Optional)</label>
          <input
            type="text"
            className="form-control"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Additional notes"
          />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Processing...' : 'Submit Payment'}
          </button>
        </div>
      </form>
      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mt-3`}>
          {message}
        </div>
      )}
    </div>
  );
}

function MyApartment() {
  const [apartment, setApartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadApartment();
  }, []);

  async function loadApartment() {
    try {
      setLoading(true);
      const data = await apartmentAPI.getAll();
      if (data.length > 0) {
        setApartment(data[0]);
      }
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 muted">Loading apartment information...</p>
    </div>
  );
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!apartment) return (
    <div className="alert alert-info">
      <strong>No apartment assigned.</strong> Please contact the administrator to get assigned to an apartment.
    </div>
  );

  return (
    <div>
      <h3 className="mb-4">My Apartment</h3>
      <div className="row g-4">
        <div className="col-md-8">
          <div className="card card-shadow">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <h4 className="card-title mb-2">Apartment #{apartment.apartmentNumber}</h4>
                  <span className={`badge ${apartment.status === 'occupied' ? 'bg-success' : 'bg-secondary'}`} style={{ fontSize: '0.875rem' }}>
                    {apartment.status.toUpperCase()}
                  </span>
                </div>
                <div className="text-end">
                  <div className="stats-value" style={{ fontSize: '2.5rem', color: 'var(--primary-light)' }}>
                    🏠
                  </div>
                </div>
              </div>
              <div className="row g-3">
                <div className="col-6">
                  <div className="stats-card">
                    <div className="stats-label">Floor</div>
                    <div className="stats-value" style={{ fontSize: '1.5rem' }}>{apartment.floor}</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="stats-card">
                    <div className="stats-label">Block</div>
                    <div className="stats-value" style={{ fontSize: '1.5rem' }}>{apartment.block || 'N/A'}</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="stats-card">
                    <div className="stats-label">Area</div>
                    <div className="stats-value" style={{ fontSize: '1.5rem' }}>{apartment.area} sqft</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="stats-card">
                    <div className="stats-label">Bedrooms</div>
                    <div className="stats-value" style={{ fontSize: '1.5rem' }}>{apartment.bedrooms}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-shadow">
            <div className="card-body text-center">
              <div className="mb-3" style={{ fontSize: '4rem' }}>🏢</div>
              <h5>Apartment Details</h5>
              <p className="muted mt-3">
                This is your assigned apartment. All bills and payments will be associated with this apartment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResidentDashboard() {
  return (
    <main className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="page-title m-0">Resident Dashboard</h2>
          <p className="muted mb-0">Manage your apartment, bills, and payments</p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <span className="badge text-bg-success" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
            👤 Resident
          </span>
          <button
            className="btn btn-outline-light btn-sm"
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              window.location.href = '/';
            }}
          >
            Logout
          </button>
        </div>
      </div>
      <ul className="nav nav-pills mb-4">
        <li className="nav-item">
          <Link className="nav-link" to="apartment">
            🏠 My Apartment
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="bills">
            💰 My Bills
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="payments">
            💳 My Payments
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="payments/new">
            ➕ Make Payment
          </Link>
        </li>
      </ul>
      <div className="card card-shadow">
        <div className="card-body">
          <Routes>
            <Route path="apartment" element={<MyApartment />} />
            <Route path="bills" element={<MyBills />} />
            <Route path="payments" element={<MyPayments />} />
            <Route path="payments/new" element={<MakePayment />} />
            <Route path="*" element={
              <div className="text-center py-5">
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👋</div>
                <h4 className="mb-3">Welcome to Your Dashboard</h4>
                <p className="muted">Select a tab above to get started.</p>
              </div>
            } />
          </Routes>
        </div>
      </div>
    </main>
  );
}

