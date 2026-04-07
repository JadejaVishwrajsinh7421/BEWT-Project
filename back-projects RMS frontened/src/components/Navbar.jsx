import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Layers } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'admin';
  const isApprover = user?.role === 'approver' || isAdmin;

  const navLink = (to, label) => (
    <Link
      to={to}
      onClick={() => setOpen(false)}
      className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === to
        ? 'bg-indigo-600 text-white'
        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
        }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <Layers className="w-5 h-5" />
          </div>
          <span className="text-white font-semibold hidden sm:block">Darshan University</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLink('/', 'Dashboard')}
          {navLink('/book', 'Book Resource')}
          {navLink('/my-bookings', 'My Bookings')}
          {isApprover && navLink('/approvals', 'Approvals')}
          {isApprover && navLink('/maintenance', 'Maintenance')}
          {isApprover && navLink('/reports', 'Reports')}
          {isAdmin && navLink('/resource-types', 'Resource Types')}
          {isAdmin && navLink('/buildings', 'Buildings')}
          {isAdmin && navLink('/resources', 'Resources')}
          {isAdmin && navLink('/facilities', 'Facilities')}
          {isAdmin && navLink('/storage', 'Storage')}
        </div>

        {/* User info + Logout */}
        <div className="hidden md:flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-indigo-400 capitalize">{user?.role}</p>
          </div>
          <button onClick={handleLogout} className="btn-secondary text-xs py-1.5 px-3">
            Logout
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-400 hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 space-y-1 bg-gray-900 border-b border-gray-800">
          {navLink('/', 'Dashboard')}
          {navLink('/book', 'Book Resource')}
          {navLink('/my-bookings', 'My Bookings')}
          {isApprover && navLink('/approvals', 'Approvals')}
          {isApprover && navLink('/maintenance', 'Maintenance')}
          {isApprover && navLink('/reports', 'Reports')}
          {isAdmin && navLink('/resource-types', 'Resource Types')}
          {isAdmin && navLink('/buildings', 'Buildings')}
          {isAdmin && navLink('/resources', 'Resources')}
          {isAdmin && navLink('/facilities', 'Facilities')}
          {isAdmin && navLink('/storage', 'Storage')}
          <div className="pt-2 border-t border-gray-800 flex items-center justify-between">
            <div>
              <p className="text-sm text-white">{user?.name}</p>
              <p className="text-xs text-indigo-400 capitalize">{user?.role}</p>
            </div>
            <button onClick={handleLogout} className="btn-secondary text-xs py-1.5 px-3">
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;