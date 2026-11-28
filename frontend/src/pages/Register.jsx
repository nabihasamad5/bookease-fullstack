import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getError } from '../api';
import Alert from '../components/Alert';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', phone: '', role: 'user' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) return setError('Name must be at least 2 characters');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    try {
      setBusy(true);
      const { confirm, ...payload } = form;
      const user = await register(payload);
      navigate(user.role === 'user' ? '/' : '/manage-services', { replace: true });
    } catch (err) {
      setError(getError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Create account</h2>
      <Alert>{error}</Alert>
      <label>Name</label>
      <input name="name" value={form.name} onChange={handleChange} />
      <label>Email</label>
      <input name="email" type="email" value={form.email} onChange={handleChange} />
      <label>Phone (optional)</label>
      <input name="phone" value={form.phone} onChange={handleChange} />
      <label>Password</label>
      <input name="password" type="password" value={form.password} onChange={handleChange} />
      <label>Confirm password</label>
      <input name="confirm" type="password" value={form.confirm} onChange={handleChange} />
      <label>I want to</label>
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="user">Book services (User)</option>
        <option value="provider">Offer services (Provider)</option>
      </select>
      <button className="btn" disabled={busy}>{busy ? 'Creating...' : 'Register'}</button>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </form>
  );
}
