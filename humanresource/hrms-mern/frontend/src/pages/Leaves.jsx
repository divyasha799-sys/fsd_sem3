import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

export default function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [leaveType, setLeaveType] = useState('Casual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchLeaves = async () => {
    try {
      const { data } = await API.get('/leaves');
      setLeaves(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load leave requests');
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleApply = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await API.post('/leaves', { leaveType, startDate, endDate, reason });
      setMessage('Leave request submitted!');
      setStartDate('');
      setEndDate('');
      setReason('');
      fetchLeaves();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit leave request');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    setError('');
    try {
      await API.put(`/leaves/${id}/status`, { status });
      fetchLeaves();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update leave status');
    }
  };

  const canReview = user.role === 'Admin/HR' || user.role === 'Manager';

  return (
    <div style={{ maxWidth: 1000, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Leave Management</h2>
        <Link to="/dashboard">← Back to Dashboard</Link>
      </div>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleApply} style={{ marginBottom: 24, padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
        <h3 style={{ marginTop: 0 }}>Apply for Leave</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
          <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)} style={{ padding: 8 }}>
            <option value="Casual">Casual</option>
            <option value="Sick">Sick</option>
            <option value="Earned">Earned</option>
          </select>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
            style={{ padding: 8 }}
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
            style={{ padding: 8 }}
          />
          <input
            type="text"
            placeholder="Reason for leave"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            style={{ flex: 1, minWidth: 200, padding: 8 }}
          />
          <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
            Submit
          </button>
        </div>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
            <th style={thStyle}>Employee</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>From</th>
            <th style={thStyle}>To</th>
            <th style={thStyle}>Reason</th>
            <th style={thStyle}>Status</th>
            {canReview && <th style={thStyle}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave._id}>
              <td style={tdStyle}>{leave.employee?.name || 'You'}</td>
              <td style={tdStyle}>{leave.leaveType}</td>
              <td style={tdStyle}>{new Date(leave.startDate).toLocaleDateString()}</td>
              <td style={tdStyle}>{new Date(leave.endDate).toLocaleDateString()}</td>
              <td style={tdStyle}>{leave.reason}</td>
              <td style={tdStyle}>{leave.status}</td>
              {canReview && (
                <td style={tdStyle}>
                  {leave.status === 'Pending' && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        onClick={() => handleStatusUpdate(leave._id, 'Approved')}
                        style={{ color: 'green', cursor: 'pointer' }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(leave._id, 'Rejected')}
                        style={{ color: 'red', cursor: 'pointer' }}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </td>
              )}
            </tr>
          ))}
          {leaves.length === 0 && (
            <tr>
              <td colSpan={canReview ? 7 : 6} style={{ padding: 16, textAlign: 'center' }}>
                No leave requests found.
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