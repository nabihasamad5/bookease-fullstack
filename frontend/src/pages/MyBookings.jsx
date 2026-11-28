import { useEffect, useState } from 'react';
import api, { getError } from '../api';
import Alert from '../components/Alert';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    try {
      const res = await api.get('/bookings/my');
      setBookings(res.data.data);
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    setError(''); setSuccess('');
    try {
      await api.patch(`/bookings/${id}/cancel`);
      setSuccess('Booking cancelled');
      load();
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <div>
      <h2>My Bookings</h2>
      <Alert>{error}</Alert>
      <Alert type="success">{success}</Alert>
      {loading && <p>Loading...</p>}
      {!loading && bookings.length === 0 && <p>You have no bookings yet.</p>}
      <div className="grid">
        {bookings.map((b) => (
          <div className="card" key={b._id}>
            <h3>{b.service?.name}</h3>
            <p>{b.date} · {b.startTime} - {b.endTime}</p>
            <p className="muted">Provider: {b.provider?.name}</p>
            <p><span className={`status ${b.status}`}>{b.status}</span></p>
            {['pending', 'confirmed'].includes(b.status) && (
              <button className="btn small danger" onClick={() => cancel(b._id)}>Cancel</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
