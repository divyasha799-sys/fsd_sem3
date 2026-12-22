import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

export default function Payroll() {
  const [records, setRecords] = useState([]);
  const [employee, setEmployee] = useState('');
  const [payPeriod, setPayPeriod] = useState('');
  const [basicSalary, setBasicSalary] = useState('');
  const [allowances, setAllowances] = useState('');
  const [deductions, setDeductions] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchPayroll = async () => {
    try {
      const { data } = await API.get('/payroll');
      setRecords(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load payroll records');
    }
  };

  useEffect(() => {
    fetchPayroll();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await API.post('/payroll', {
        employee,
        payPeriod,
        basicSalary: Number(basicSalary),
        allowances: Number(allowances) || 0,
        deductions: Number(deductions) || 0,
      });
      setMessage('Payroll record created!');
      setEmployee('');
      setPayPeriod('');
      setBasicSalary('');
      setAllowances('');
      setDeductions('');
      fetchPayroll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create payroll record');
    }
  };

  const handleMarkPaid = async (id) => {
    setError('');
    try {
      await API.put(`/payroll/${id}/pay`);
      fetchPayroll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update payment status');
    }
  };

  return (
    <div style={{ maxWidth: 1050, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Payroll</h2>
        <Link to="/dashboard">← Back to Dashboard</Link>
      </div>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {user.role === 'Admin/HR' && (
        <form onSubmit={handleCreate} style={{ marginBottom: 24, padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
          <h3 style={{ marginTop: 0 }}>Create Payroll Record</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Employee ObjectId"
              value={employee}
              onChange={(e) => setEmployee(e.target.value)}
              required
              style={{ padding: 8, minWidth: 180 }}
            />
            <input
              type="text"
              placeholder="Pay Period (e.g. Dec 2026)"
              value={payPeriod}
              onChange={(e) => setPayPeriod(e.target.value)}
              required
              style={{ padding: 8, minWidth: 170 }}
            />
            <input
              type="number"
              placeholder="Basic Salary"
              value={basicSalary}
              onChange={(e) => setBasicSalary(e.target.value)}
              required
              style={{ padding: 8, width: 120 }}
            />
            <input
              type="number"
              placeholder="Allowances"
              value={allowances}
              onChange={(e) => setAllowances(e.target.value)}
              style={{ padding: 8, width: 110 }}
            />
            <input
              type="number"
              placeholder="Deductions"
              value={deductions}
              onChange={(e) => setDeductions(e.target.value)}
              style={{ padding: 8, width: 110 }}
            />
            <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
              Create
            </button>
          </div>
        </form>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
            <th style={thStyle}>Employee</th>
            <th style={thStyle}>Pay Period</th>
            <th style={thStyle}>Basic</th>
            <th style={thStyle}>Allowances</th>
            <th style={thStyle}>Deductions</th>
            <th style={thStyle}>Net Pay</th>
            <th style={thStyle}>Status</th>
            {user.role === 'Admin/HR' && <th style={thStyle}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((rec) => (
            <tr key={rec._id}>
              <td style={tdStyle}>{rec.employee?.name || 'You'}</td>
              <td style={tdStyle}>{rec.payPeriod}</td>
              <td style={tdStyle}>{rec.basicSalary}</td>
              <td style={tdStyle}>{rec.allowances}</td>
              <td style={tdStyle}>{rec.deductions}</td>
              <td style={tdStyle}><strong>{rec.netPay}</strong></td>
              <td style={tdStyle}>{rec.status}</td>
              {user.role === 'Admin/HR' && (
                <td style={tdStyle}>
                  {rec.status === 'Pending' ? (
                    <button
                      onClick={() => handleMarkPaid(rec._id)}
                      style={{ color: 'green', cursor: 'pointer' }}
                    >
                      Mark Paid
                    </button>
                  ) : (
                    rec.paymentDate ? new Date(rec.paymentDate).toLocaleDateString() : 'Paid'
                  )}
                </td>
              )}
            </tr>
          ))}
          {records.length === 0 && (
            <tr>
              <td colSpan={user.role === 'Admin/HR' ? 8 : 7} style={{ padding: 16, textAlign: 'center' }}>
                No payroll records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = { padding: 10, borderBottom: '1px solid #ddd' };
const tdStyle = { padding: 10, borderBottom: '1px solid #eee' };