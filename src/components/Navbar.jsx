import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const env = import.meta.env.VITE_APP_ENV || 'development';

  return (
    <header className="site-header">
      {/* Top bar — edition line */}
      <div className="header-edition">
        <span>Experiment 10 · Week 10</span>
        <span className={`env-pill ${env}`}>{env}</span>
        <span className="edition-right">Packaging & Deployment</span>
      </div>

      {/* Main nav */}
      <nav className="navbar">
        <NavLink to="/" className="nav-brand">
          <span className="brand-serif">Deploy</span>
          <span className="brand-sans">Lab</span>
        </NavLink>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/"          end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/products"      className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Products</NavLink>
          <NavLink to="/contact"       className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
          <NavLink to="/dashboard"     className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Dashboard</NavLink>
          <NavLink to="/deployment"    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Deploy</NavLink>
        </div>

        <div className="nav-auth">
          {isLoggedIn
            ? <>
                <span className="nav-user">{user.name}</span>
                <button className="btn-outline xs" onClick={() => { logout(); navigate('/'); }}>Sign out</button>
              </>
            : <NavLink to="/login" className="btn-fill xs">Sign in</NavLink>
          }
          <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  );
}
