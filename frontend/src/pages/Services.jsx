import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getError } from '../api';
import Alert from '../components/Alert';

export default function Services() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        setLoading(true);
        setError('');
        const res = await api.get('/services', { params: { search, category } });
        setServices(res.data.data);
      } catch (err) {
        setError(getError(err));
      } finally {
        setLoading(false);
      }
    }, 300); // small debounce
    return () => clearTimeout(t);
  }, [search, category]);

  return (
    <div>
      <h2>Available Services</h2>
      <div className="row">
        <input placeholder="Search services..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <input placeholder="Category (e.g. Salon)" value={category} onChange={(e) => setCategory(e.target.value)} />
      </div>
      <Alert>{error}</Alert>
      {loading && <p>Loading...</p>}
      {!loading && !error && services.length === 0 && <p>No services found.</p>}
      <div className="grid">
        {services.map((s) => (
          <div className="card" key={s._id}>
            <h3>{s.name}</h3>
            <p className="muted">{s.category} · by {s.provider?.name}</p>
            <p>{s.description}</p>
            <p><b>Rs {s.price}</b> · {s.duration} min</p>
            <Link className="btn small" to={`/services/${s._id}`}>View & Book</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
