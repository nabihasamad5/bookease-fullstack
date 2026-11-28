import { useEffect, useState } from 'react';
import api, { getError } from '../api';
import Alert from '../components/Alert';

const empty = { name: '', description: '', category: '', price: '', duration: 60, startTime: '09:00', endTime: '17:00' };

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    try {
      const res = await api.get('/services/mine');
      setServices(res.data.data);
    } catch (err) {
      setError(getError(err));
    }
  };
  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!form.name.trim() || !form.category.trim()) return setError('Name and category are required');
    if (Number(form.price) < 0 || form.price === '') return setError('Enter a valid price');
    if (form.startTime >= form.endTime) return setError('End time must be after start time');
    const payload = { ...form, price: Number(form.price), duration: Number(form.duration) };
    try {
      if (editId) await api.put(`/services/${editId}`, payload);
      else await api.post('/services', payload);
      setSuccess(editId ? 'Service updated' : 'Service created');
      setForm(empty);
      setEditId(null);
      load();
    } catch (err) {
      setError(getError(err));
    }
  };

  const startEdit = (s) => {
    setEditId(s._id);
    setForm({
      name: s.name, description: s.description, category: s.category, price: s.price,
      duration: s.duration, startTime: s.startTime, endTime: s.endTime,
    });
    window.scrollTo(0, 0);
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    setError(''); setSuccess('');
    try {
      await api.delete(`/services/${id}`);
      setSuccess('Service deleted');
      load();
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <div>
      <h2>{editId ? 'Edit service' : 'Add a service'}</h2>
      <Alert>{error}</Alert>
      <Alert type="success">{success}</Alert>
      <form className="card form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        <label>Category</label>
        <input name="category" value={form.category} onChange={handleChange} />
        <label>Description</label>
        <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
        <label>Price (Rs)</label>
        <input name="price" type="number" min="0" value={form.price} onChange={handleChange} />
        <label>Duration (minutes)</label>
        <input name="duration" type="number" min="15" step="15" value={form.duration} onChange={handleChange} />
        <label>Working hours</label>
        <div className="row">
          <input name="startTime" type="time" value={form.startTime} onChange={handleChange} />
          <input name="endTime" type="time" value={form.endTime} onChange={handleChange} />
        </div>
        <button className="btn">{editId ? 'Update' : 'Create'}</button>
        {editId && <button type="button" className="btn small" onClick={() => { setEditId(null); setForm(empty); }}>Cancel edit</button>}
      </form>

      <h3>Your services</h3>
      {services.length === 0 && <p>No services yet.</p>}
      <div className="grid">
        {services.map((s) => (
          <div className="card" key={s._id}>
            <h3>{s.name}</h3>
            <p className="muted">{s.category}</p>
            <p>Rs {s.price} · {s.duration} min · {s.startTime}-{s.endTime}</p>
            <button className="btn small" onClick={() => startEdit(s)}>Edit</button>
            <button className="btn small danger" onClick={() => remove(s._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
