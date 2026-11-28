import { useEffect, useState } from 'react';
import api, { getError } from '../api';
import Alert from '../components/Alert';

const NEXT = {
  pending: [['confirmed', 'Confirm'], ['cancelled', 'Reject']],
  confirmed: [['completed', 'Complete'], ['cancelled', 'Cancel']],
};

export default function ProviderDashboard() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/bookings', { params: { status: filter } });
      setBookings(res.data.data);
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [filter]);

  const changeStatus = async (id, status) => {
    setError('');
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      load();
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <div>
      <h2>Bookings</h2>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
      <Alert>{error}</Alert>
      {loading && <p>Loading...</p>}
      {!loading && bookings.length === 0 && <p>No bookings found.</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Customer</th><th>Service</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>{b.user?.name}<br /><small>{b.user?.email}</small></td>
                <td>{b.service?.name}</td>
                <td>{b.date}</td>
                <td>{b.startTime} - {b.endTime}</td>
                <td><span className={`status ${b.status}`}>{b.status}</span></td>
                <td>
                  {(NEXT[b.status] || []).map(([s, label]) => (
                    <button key={s} className={`btn small ${s === 'cancelled' ? 'danger' : ''}`} onClick={() => changeStatus(b._id, s)}>
                      {label}
                    </button>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
