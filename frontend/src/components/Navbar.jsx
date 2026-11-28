import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">BookEase</Link>
      <div className="links">
        <Link to="/">Services</Link>
        {user?.role === 'user' && <Link to="/my-bookings">My Bookings</Link>}
        {(user?.role === 'provider' || user?.role === 'admin') && (
          <>
            <Link to="/dashboard">Bookings</Link>
            <Link to="/manage-services">Manage Services</Link>
          </>
        )}
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        {user ? (
          <>
            <span className="badge">{user.name} ({user.role})</span>
            <button className="btn small" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
