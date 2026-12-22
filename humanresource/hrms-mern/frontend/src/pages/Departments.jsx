import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const fetchDepartments = async () => {
    try {
      const { data } = await API.get('/departments');
      setDepartments(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load departments');
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await API.post('/departments', { name, description });
      setDepartments((prev) => [...prev, data]);
      setName('');
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add department');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this department?')) return;
    try {
      await API.delete(`/departments/${id}`);
      setDepartments((prev) => prev.filter((dept) => dept._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete department');
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Departments</h2>
        <Link to="/dashboard">← Back to Dashboard</Link>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {user.role === 'Admin/HR' && (
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <input
            type="text"
            placeholder="Department name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ flex: 1, padding: 8 }}
          />
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ flex: 2, padding: 8 }}
          />
          <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
            Add Department
          </button>
        </form>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Description</th>
            <th style={thStyle}>Manager</th>
            {user.role === 'Admin/HR' && <th style={thStyle}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept._id}>
              <td style={tdStyle}>{dept.name}</td>
              <td style={tdStyle}>{dept.description || '-'}</td>
              <td style={tdStyle}>{dept.manager?.name || 'Unassigned'}</td>
              {user.role === 'Admin/HR' && (
                <td style={tdStyle}>
                  <button
                    onClick={() => handleDelete(dept._id)}
                    style={{ color: 'red', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
          {departments.length === 0 && (
            <tr>
              <td colSpan={user.role === 'Admin/HR' ? 4 : 3} style={{ padding: 16, textAlign: 'center' }}>
                No departments found.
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