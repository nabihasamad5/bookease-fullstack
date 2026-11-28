import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getError } from '../api';
import Alert from '../components/Alert';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email');
    if (!form.password) return setError('Password is required');
    try {
      setBusy(true);
      const user = await login(form.email, form.password);
      const fallback = user.role === 'user' ? '/' : '/dashboard';
      navigate(location.state?.from?.pathname || fallback, { replace: true });
    } catch (err) {
      setError(getError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Login</h2>
      <Alert>{error}</Alert>
      <label>Email</label>
      <input name="email" type="email" value={form.email} onChange={handleChange} />
      <label>Password</label>
      <input name="password" type="password" value={form.password} onChange={handleChange} />
      <button className="btn" disabled={busy}>{busy ? 'Logging in...' : 'Login'}</button>
      <p>No account? <Link to="/register">Register</Link></p>
    </form>
  );
}
