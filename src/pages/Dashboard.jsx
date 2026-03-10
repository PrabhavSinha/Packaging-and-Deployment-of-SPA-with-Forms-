import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="page page-anim">
      <p className="eyebrow">Protected Route · /dashboard</p>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-sub">Welcome back, <strong>{user?.name}</strong>. This page requires authentication.</p>

      <div className="dash-grid">
        <div className="dash-card dash-card--accent">
          <h3>Auth Status</h3>
          <p>Signed in as <strong>{user?.name}</strong></p>
          <p className="muted">{user?.email}</p>
        </div>
        <div className="dash-card">
          <h3>SPA Routing</h3>
          <p><Link to="/products">Products</Link> uses dynamic routes <code>/products/:id</code>.</p>
          <p><Link to="/contact">Contact</Link> is also protected.</p>
        </div>
        <div className="dash-card">
          <h3>Nested Routes</h3>
          <p>Open any product and click <em>Reviews</em> or <em>Specs</em> — those are nested routes with <code>&lt;Outlet&gt;</code>.</p>
        </div>
      </div>
    </div>
  );
}
