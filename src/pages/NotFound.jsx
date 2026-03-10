import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page page-anim not-found">
      <span className="nf-num">404</span>
      <h1 className="nf-title">Page not found</h1>
      <p className="muted">The route you requested doesn't exist in this SPA.</p>
      <Link to="/" className="btn-fill">Return home</Link>
    </div>
  );
}
