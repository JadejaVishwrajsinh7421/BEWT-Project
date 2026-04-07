import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Auth pages
import Login from './pages/Login';
import Register from './pages/Register';

// Main pages
import Dashboard from './pages/Dashboard';
import ResourceTypes from './pages/ResourceTypes';
import Buildings from './pages/Buildings';
import Resources from './pages/Resources';
import Facilities from './pages/Facilities';
import Storage from './pages/Storage';
import BookResource from './pages/BookResource';
import MyBookings from './pages/MyBookings';
import ApprovalPanel from './pages/ApprovalPanel';
import MaintenancePanel from './pages/MaintenancePanel';
import Reports from './pages/Reports';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

const RoleRoute = ({ children, roles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans">
      {user && <Navbar />}
      <main className={user ? 'pt-16' : ''}>
        <Routes>
          {/* Public */}
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />

          {/* All logged-in users */}
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/book" element={<PrivateRoute><BookResource /></PrivateRoute>} />
          <Route path="/my-bookings" element={<PrivateRoute><MyBookings /></PrivateRoute>} />

          {/* Admin only */}
          <Route path="/resource-types" element={<RoleRoute roles={['admin']}><ResourceTypes /></RoleRoute>} />
          <Route path="/buildings" element={<RoleRoute roles={['admin']}><Buildings /></RoleRoute>} />
          <Route path="/resources" element={<RoleRoute roles={['admin']}><Resources /></RoleRoute>} />
          <Route path="/facilities" element={<RoleRoute roles={['admin']}><Facilities /></RoleRoute>} />
          <Route path="/storage" element={<RoleRoute roles={['admin']}><Storage /></RoleRoute>} />

          {/* Approver + Admin */}
          <Route path="/approvals" element={<RoleRoute roles={['admin', 'approver']}><ApprovalPanel /></RoleRoute>} />
          <Route path="/maintenance" element={<RoleRoute roles={['admin', 'approver']}><MaintenancePanel /></RoleRoute>} />
          <Route path="/reports" element={<RoleRoute roles={['admin', 'approver']}><Reports /></RoleRoute>} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;