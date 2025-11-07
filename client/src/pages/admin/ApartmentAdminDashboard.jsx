import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { apartmentAPI, billAPI, paymentAPI, adminAPI } from '../../api';

function Apartments() {
  const [apartments, setApartments] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    apartmentNumber: '',
    floor: '',
    block: '',
    area: '',
    bedrooms: '2',
    resident: '',
    status: 'vacant'
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadApartments();
    loadUsers();
  }, []);

  async function loadApartments() {
    try {
      const data = await apartmentAPI.getAll();
      setApartments(data);
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function loadUsers() {
    try {
      const data = await adminAPI.getUsers();
      const residents = data.filter(u => u.role === 'resident');
      setUsers(residents);
    } catch (err) {
      console.error('Failed to load users:', err);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      await apartmentAPI.create({
        apartmentNumber: form.apartmentNumber,
        floor: parseInt(form.floor),
        block: form.block || undefined,
        area: parseFloat(form.area),
        bedrooms: parseInt(form.bedrooms),
        resident: form.resident || undefined,
        status: form.status
      });
      setMessage('Apartment created successfully!');
      setForm({
        apartmentNumber: '',
        floor: '',
        block: '',
        area: '',
        bedrooms: '2',
        resident: '',
        status: 'vacant'
      });
      loadApartments();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this apartment?')) return;
    try {
      await apartmentAPI.delete(id);
      setMessage('Apartment deleted successfully!');
      loadApartments();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleAssignResident(apartmentId, residentId) {
    try {
      await apartmentAPI.assignResident(apartmentId, residentId);
      setMessage('Resident assigned successfully!');
      loadApartments();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div>
      <h3>Apartments</h3>
      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mb-3`}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit} className="row g-2 mb-3">
        <div className="col-md-2">
          <input
            className="form-control"
            placeholder="Apt Number"
            value={form.apartmentNumber}
            onChange={(e) => setForm({ ...form, apartmentNumber: e.target.value })}
            required
          />
        </div>
        <div className="col-md-1">
          <input
            type="number"
            className="form-control"
            placeholder="Floor"
            value={form.floor}
            onChange={(e) => setForm({ ...form, floor: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            className="form-control"
            placeholder="Block"
            value={form.block}
            onChange={(e) => setForm({ ...form, block: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Area (sqft)"
            value={form.area}
            onChange={(e) => setForm({ ...form, area: e.target.value })}
            required
          />
        </div>
        <div className="col-md-1">
          <input
            type="number"
            className="form-control"
            placeholder="Beds"
            value={form.bedrooms}
            onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="vacant">Vacant</option>
            <option value="occupied">Occupied</option>
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Apartment #</th>
              <th>Floor</th>
              <th>Block</th>
              <th>Area</th>
              <th>Bedrooms</th>
              <th>Resident</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {apartments.map(apt => (
              <tr key={apt._id}>
                <td>{apt.apartmentNumber}</td>
                <td>{apt.floor}</td>
                <td>{apt.block || 'N/A'}</td>
                <td>{apt.area} sqft</td>
                <td>{apt.bedrooms}</td>
                <td>{apt.resident?.name || 'Unassigned'}</td>
                <td>
                  <span className={`badge ${apt.status === 'occupied' ? 'bg-success' : 'bg-secondary'}`}>
                    {apt.status}
                  </span>
                </td>
                <td>
                  <div className="d-flex gap-1">
                    <select
                      className="form-select form-select-sm"
                      value={apt.resident?._id || ''}
                      onChange={(e) => {
                        if (e.target.value) {
                          handleAssignResident(apt._id, e.target.value);
                        }
                      }}
                    >
                      <option value="">Assign Resident</option>
                      {users.map(user => (
                        <option key={user._id} value={user._id}>
                          {user.name} ({user.email})
                        </option>
                      ))}
                    </select>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(apt._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Bills() {
  const [bills, setBills] = useState([]);
  const [apartments, setApartments] = useState([]);
  const [form, setForm] = useState({
    apartment: '',
    month: '',
    year: new Date().getFullYear().toString(),
    maintenanceAmount: '',
    waterCharges: '0',
    electricityCharges: '0',
    parkingCharges: '0',
    otherCharges: '0',
    dueDate: '',
    description: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBills();
    loadApartments();
  }, []);

  async function loadBills() {
    try {
      const data = await billAPI.getAll();
      setBills(data);
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function loadApartments() {
    try {
      const data = await apartmentAPI.getAll();
      const occupied = data.filter(a => a.status === 'occupied' && a.resident);
      setApartments(occupied);
    } catch (err) {
      console.error('Failed to load apartments:', err);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      await billAPI.create({
        apartment: form.apartment,
        month: form.month,
        year: parseInt(form.year),
        maintenanceAmount: parseFloat(form.maintenanceAmount) || 0,
        waterCharges: parseFloat(form.waterCharges) || 0,
        electricityCharges: parseFloat(form.electricityCharges) || 0,
        parkingCharges: parseFloat(form.parkingCharges) || 0,
        otherCharges: parseFloat(form.otherCharges) || 0,
        dueDate: form.dueDate,
        description: form.description || undefined
      });
      setMessage('Bill created successfully!');
      setForm({
        apartment: '',
        month: '',
        year: new Date().getFullYear().toString(),
        maintenanceAmount: '',
        waterCharges: '0',
        electricityCharges: '0',
        parkingCharges: '0',
        otherCharges: '0',
        dueDate: '',
        description: ''
      });
      loadBills();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this bill?')) return;
    try {
      await billAPI.delete(id);
      setMessage('Bill deleted successfully!');
      loadBills();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div>
      <h3>Bills</h3>
      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mb-3`}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit} className="row g-2 mb-3">
        <div className="col-md-3">
          <select
            className="form-select"
            value={form.apartment}
            onChange={(e) => setForm({ ...form, apartment: e.target.value })}
            required
          >
            <option value="">Select Apartment</option>
            {apartments.map(apt => (
              <option key={apt._id} value={apt._id}>
                {apt.apartmentNumber} - {apt.resident?.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <input
            type="month"
            className="form-control"
            value={form.month}
            onChange={(e) => setForm({ ...form, month: e.target.value })}
            required
          />
        </div>
        <div className="col-md-1">
          <input
            type="number"
            className="form-control"
            placeholder="Year"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Maintenance"
            value={form.maintenanceAmount}
            onChange={(e) => setForm({ ...form, maintenanceAmount: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            type="date"
            className="form-control"
            placeholder="Due Date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Bill'}
          </button>
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Water Charges"
            value={form.waterCharges}
            onChange={(e) => setForm({ ...form, waterCharges: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Electricity"
            value={form.electricityCharges}
            onChange={(e) => setForm({ ...form, electricityCharges: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Parking"
            value={form.parkingCharges}
            onChange={(e) => setForm({ ...form, parkingCharges: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Other Charges"
            value={form.otherCharges}
            onChange={(e) => setForm({ ...form, otherCharges: e.target.value })}
          />
        </div>
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
      </form>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Bill Number</th>
              <th>Apartment</th>
              <th>Resident</th>
              <th>Month/Year</th>
              <th>Total Amount</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bills.map(bill => (
              <tr key={bill._id}>
                <td>{bill.billNumber}</td>
                <td>{bill.apartment?.apartmentNumber || 'N/A'}</td>
                <td>{bill.resident?.name || 'N/A'}</td>
                <td>{bill.month} / {bill.year}</td>
                <td>₹{bill.totalAmount?.toFixed(2)}</td>
                <td>{new Date(bill.dueDate).toLocaleDateString()}</td>
                <td>
                  <span className={`badge ${
                    bill.status === 'paid' ? 'bg-success' :
                    bill.status === 'overdue' ? 'bg-danger' : 'bg-warning'
                  }`}>
                    {bill.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(bill._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Payments() {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadPayments();
  }, []);

  async function loadPayments() {
    try {
      const data = await paymentAPI.getAll();
      setPayments(data);
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Are you sure you want to delete this payment?')) return;
    try {
      await paymentAPI.delete(id);
      setMessage('Payment deleted successfully!');
      loadPayments();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div>
      <h3>Payments</h3>
      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mb-3`}>
          {message}
        </div>
      )}
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Payment Number</th>
              <th>Bill Number</th>
              <th>Apartment</th>
              <th>Resident</th>
              <th>Amount</th>
              <th>Payment Date</th>
              <th>Method</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(payment => (
              <tr key={payment._id}>
                <td>{payment.paymentNumber}</td>
                <td>{payment.bill?.billNumber || 'N/A'}</td>
                <td>{payment.apartment?.apartmentNumber || 'N/A'}</td>
                <td>{payment.resident?.name || 'N/A'}</td>
                <td>₹{payment.amount?.toFixed(2)}</td>
                <td>{new Date(payment.paymentDate).toLocaleDateString()}</td>
                <td>{payment.paymentMethod}</td>
                <td>
                  <span className={`badge ${
                    payment.status === 'completed' ? 'bg-success' :
                    payment.status === 'failed' ? 'bg-danger' : 'bg-warning'
                  }`}>
                    {payment.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(payment._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'resident',
    phone: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const data = await adminAPI.getUsers();
      setUsers(data);
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);
    try {
      await adminAPI.createUser(form);
      setMessage('User created successfully!');
      setForm({
        name: '',
        email: '',
        password: '',
        role: 'resident',
        phone: ''
      });
      loadUsers();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h3>Users</h3>
      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mb-3`}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit} className="row g-2 mb-3">
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="resident">Resident</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create'}
          </button>
        </div>
      </form>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>ID</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone || 'N/A'}</td>
                <td>
                  <span className={`badge ${user.role === 'admin' ? 'bg-primary' : 'bg-success'}`}>
                    {user.role}
                  </span>
                </td>
                <td>{user.autoId || user._id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ApartmentAdminDashboard() {
  return (
    <main className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="page-title m-0">Admin Dashboard</h2>
          <p className="muted mb-0">Manage apartments, bills, payments, and users</p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <span className="badge text-bg-primary" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
            👑 Admin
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
          <Link className="nav-link" to="apartments">
            🏢 Apartments
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="bills">
            💰 Bills
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="payments">
            💳 Payments
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="users">
            👥 Users
          </Link>
        </li>
      </ul>
      <div className="card card-shadow">
        <div className="card-body">
          <Routes>
            <Route path="apartments" element={<Apartments />} />
            <Route path="bills" element={<Bills />} />
            <Route path="payments" element={<Payments />} />
            <Route path="users" element={<Users />} />
            <Route path="*" element={
              <div className="text-center py-5">
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>⚙️</div>
                <h4 className="mb-3">Admin Dashboard</h4>
                <p className="muted">Select a tab above to manage resources.</p>
              </div>
            } />
          </Routes>
        </div>
      </div>
    </main>
  );
}

