import { useEffect, useState } from 'react';
import api, { getError } from '../api';
import Alert from '../components/Alert';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/admin/stats'), api.get('/admin/users')])
      .then(([s, u]) => {
        setStats(s.data.data);
        setUsers(u.data.data);
      })
      .catch((e) => setError(getError(e)));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <Alert>{error}</Alert>
      {stats && (
        <div className="grid">
          {Object.entries(stats).map(([k, v]) => (
            <div className="card stat" key={k}><h3>{v}</h3><p className="muted">{k}</p></div>
          ))}
        </div>
      )}
      <h3>All users</h3>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td><td>{u.email}</td><td>{u.role}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
