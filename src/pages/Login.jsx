import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, isLoggedIn } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = location.state?.from?.pathname || '/dashboard';
  const [name, setName] = useState('');
  const [err,  setErr]  = useState('');

  if (isLoggedIn) { navigate(from, { replace: true }); return null; }

  const handle = (e) => {
    e.preventDefault();
    if (!name.trim()) { setErr('Please enter your name.'); return; }
    login(name.trim());
    navigate(from, { replace: true });
  };

  return (
    <div className="page page-anim login-page">
      <div className="login-card">
        <p className="eyebrow">Protected route gate</p>
        <h1 className="login-title">Sign In</h1>
        {location.state?.from && (
          <p className="login-redirect-note">You need to be signed in to visit <code>{location.state.from.pathname}</code></p>
        )}
        <form onSubmit={handle} className="login-form">
          <div className="field">
            <label className="field__label" htmlFor="loginName">Your name</label>
            <input id="loginName" className={`field__input ${err ? 'field__input--err' : ''}`}
              placeholder="Any name works…" value={name}
              onChange={e => { setName(e.target.value); setErr(''); }} />
            {err && <span className="field__error" role="alert">↑ {err}</span>}
          </div>
          <button type="submit" className="btn-fill full">Continue →</button>
        </form>
        <p className="login-note">Simulated login — no password needed.</p>
      </div>
    </div>
  );
}
