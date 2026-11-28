import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { getError } from '../api';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/Alert';

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export default function ServiceDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [date, setDate] = useState(today());
  const [slots, setSlots] = useState([]);
  const [slot, setSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get(`/services/${id}`).then((r) => setService(r.data.data)).catch((e) => setError(getError(e)));
  }, [id]);

  const loadSlots = async () => {
    try {
      setSlot('');
      const res = await api.get(`/services/${id}/availability`, { params: { date } });
      setSlots(res.data.data);
    } catch (err) {
      setSlots([]);
      setError(getError(err));
    }
  };

  useEffect(() => {
    if (date) loadSlots();
    // eslint-disable-next-line
  }, [id, date]);

  const handleBook = async () => {
    setError('');
    if (!user) return navigate('/login', { state: { from: { pathname: `/services/${id}` } } });
    if (!slot) return setError('Please select a time slot');
    try {
      setBusy(true);
      await api.post('/bookings', { service: id, date, startTime: slot, notes });
      navigate('/my-bookings');
    } catch (err) {
      setError(getError(err));
      loadSlots(); // refresh in case someone else took the slot
    } finally {
      setBusy(false);
    }
  };

  if (!service) return <><Alert>{error}</Alert><p>Loading...</p></>;

  return (
    <div className="card">
      <h2>{service.name}</h2>
      <p className="muted">{service.category} · by {service.provider?.name}</p>
      <p>{service.description}</p>
      <p><b>Rs {service.price}</b> · {service.duration} min · {service.startTime} - {service.endTime}</p>

      <hr />
      <h3>Book this service</h3>
      <Alert>{error}</Alert>
      <label>Date</label>
      <input type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />

      <label>Available slots</label>
      <div className="slots">
        {slots.length === 0 && <span className="muted">No slots for this date</span>}
        {slots.map((s) => (
          <button
            key={s.time}
            type="button"
            disabled={!s.available}
            className={`slot ${slot === s.time ? 'selected' : ''}`}
            onClick={() => setSlot(s.time)}
          >
            {s.time}
          </button>
        ))}
      </div>

      <label>Notes (optional)</label>
      <textarea rows="3" maxLength="300" value={notes} onChange={(e) => setNotes(e.target.value)} />

      {user && user.role !== 'user' ? (
        <p className="muted">Only customer accounts can book services.</p>
      ) : (
        <button className="btn" onClick={handleBook} disabled={busy}>
          {busy ? 'Booking...' : user ? 'Confirm booking' : 'Login to book'}
        </button>
      )}
    </div>
  );
}
