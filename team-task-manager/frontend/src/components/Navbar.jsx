import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, Briefcase, CheckSquare } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar animate-fade-in">
      <Link to="/" className="nav-brand">TeamSync</Link>
      <div className="nav-links">
        <Link to="/" className="nav-link flex items-center gap-2"><LayoutDashboard size={18} /> Dashboard</Link>
        <Link to="/projects" className="nav-link flex items-center gap-2"><Briefcase size={18} /> Projects</Link>
        <Link to="/tasks" className="nav-link flex items-center gap-2"><CheckSquare size={18} /> Tasks</Link>
        <div style={{ width: '1px', height: '24px', background: 'var(--surface-border)', margin: '0 10px' }}></div>
        <span className="nav-link" style={{ cursor: 'default' }}>{user.name} ({user.role})</span>
        <button onClick={handleLogout} className="btn btn-secondary flex items-center gap-2" style={{ padding: '0.5rem 1rem' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
