import { useNavigate, Link } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2>Welcome, {user.name || 'User'}</h2>
          <p style={{ margin: 0, color: '#555' }}>Role: <strong>{user.role}</strong></p>
        </div>
        <button onClick={handleLogout} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {(user.role === 'Admin/HR' || user.role === 'Manager') && (
          <Link to="/employees" style={cardStyle}>
            <h3>Employees</h3>
            <p>View & manage employee directory</p>
          </Link>
        )}

        <Link to="/departments" style={cardStyle}>
          <h3>Departments</h3>
          <p>View company departments</p>
        </Link>

        <Link to="/attendance" style={cardStyle}>
          <h3>Attendance</h3>
          <p>Check-in, check-out & logs</p>
        </Link>

        <Link to="/leaves" style={cardStyle}>
          <h3>Leaves</h3>
          <p>Apply & manage leave requests</p>
        </Link>

        <Link to="/payroll" style={cardStyle}>
          <h3>Payroll</h3>
          <p>Salary slips & payment status</p>
        </Link>
      </div>
    </div>
  );
}

const cardStyle = {
  display: 'block',
  padding: 20,
  border: '1px solid #ddd',
  borderRadius: 8,
  textDecoration: 'none',
  color: 'inherit',
  background: '#fafafa',
};