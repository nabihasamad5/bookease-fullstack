import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import MyBookings from './pages/MyBookings';
import ProviderDashboard from './pages/ProviderDashboard';
import ManageServices from './pages/ManageServices';
import AdminDashboard from './pages/AdminDashboard';

const Unauthorized = () => (
  <div className="container center">
    <h2>403 - Not allowed</h2>
    <p>You do not have permission to open this page.</p>
    <Link to="/">Go home</Link>
  </div>
);
const NotFound = () => (
  <div className="container center">
    <h2>404 - Page not found</h2>
    <Link to="/">Go home</Link>
  </div>
);

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-bookings" element={<ProtectedRoute roles={['user']}><MyBookings /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute roles={['provider', 'admin']}><ProviderDashboard /></ProtectedRoute>} />
          <Route path="/manage-services" element={<ProtectedRoute roles={['provider', 'admin']}><ManageServices /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
