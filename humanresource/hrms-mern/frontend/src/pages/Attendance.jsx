import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

export default function Attendance() {
  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchAttendance = async () => {
    try {
      const { data } = await API.get('/attendance');
      setRecords(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load attendance records');
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleCheckIn = async () => {
    setMessage('');
    setError('');
    try {
      await API.post('/attendance/checkin');
      setMessage('Checked in successfully!');
      fetchAttendance();
    } catch (err) {
      setError(err.response?.data?.message || 'Check-in failed');
    }
  };

  const handleCheckOut = async () => {
    setMessage('');
    setError('');
    try {
      await API.post('/attendance/checkout');
      setMessage('Checked out successfully!');
      fetchAttendance();
    } catch (err) {
      setError(err.response?.data?.message || 'Check-out failed');
    }
  };

  return (
    <div style={{ maxWidth: 950, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Attendance</h2>
        <Link to="/dashboard">← Back to Dashboard</Link>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <button onClick={handleCheckIn} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Check In
        </button>
        <button onClick={handleCheckOut} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Check Out
        </button>
      </div>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Employee</th>
            <th style={thStyle}>Check In</th>
            <th style={thStyle}>Check Out</th>
            <th style={thStyle}>Hours Worked</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec) => (
            <tr key={rec._id}>
              <td style={tdStyle}>{rec.date}</td>
              <td style={tdStyle}>{rec.employee?.name || 'You'}</td>
              <td style={tdStyle}>{new Date(rec.checkIn).toLocaleTimeString()}</td>
              <td style={tdStyle}>{rec.checkOut ? new Date(rec.checkOut).toLocaleTimeString() : '-'}</td>
              <td style={tdStyle}>{rec.hoursWorked || 0}</td>
              <td style={tdStyle}>{rec.status}</td>
            </tr>
          ))}
          {records.length === 0 && (
            <tr>
              <td colSpan={6} style={{ padding: 16, textAlign: 'center' }}>
                No attendance records found.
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