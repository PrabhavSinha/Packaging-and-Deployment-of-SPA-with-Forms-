import React from 'react';
import { Link } from 'react-router-dom';

const appTitle = import.meta.env.VITE_APP_TITLE || 'Deploy Lab';
const appEnv   = import.meta.env.VITE_APP_ENV   || 'development';
const debugOn  = import.meta.env.VITE_ENABLE_DEBUG_PANEL === 'true';

const TOPICS = [
  { num: '01', title: 'Bundling',          sub: 'Vite + Rollup',         desc: 'Vite wraps Rollup for production builds. Assets are hashed, chunked, and minified automatically.', href: '/deployment' },
  { num: '02', title: 'Tree-shaking',      sub: 'Dead code elimination', desc: 'ES modules allow Rollup to statically analyse imports and remove unused exports from the final bundle.', href: '/deployment' },
  { num: '03', title: 'Env Variables',     sub: 'VITE_* prefix',         desc: 'Variables prefixed VITE_ are baked into the bundle at build time. Secrets must never use this prefix.', href: '/deployment' },
  { num: '04', title: 'Linting',           sub: 'ESLint + Prettier',     desc: 'ESLint enforces rules; Prettier enforces formatting. Run both in CI to prevent bad code reaching production.', href: '/deployment' },
  { num: '05', title: 'Deployment',        sub: 'Netlify / Vercel',      desc: 'Push to Git → platform builds automatically. SPA redirect rules ensure React Router handles all paths.', href: '/deployment' },
  { num: '06', title: 'Lighthouse',        sub: 'Performance audit',     desc: 'Measures Performance, Accessibility, Best Practices, and SEO. Score 90+ in all categories for production readiness.', href: '/deployment' },
];

export default function Home() {
  return (
    <div className="page page-anim">

      {/* Hero — editorial spread */}
      <section className="hero-spread">
        <div className="hero-kicker">Experiment 10 · Week 10</div>
        <h1 className="hero-headline">
          Packaging &<br /><em>Deployment</em>
        </h1>
        <div className="hero-rule" />
        <p className="hero-deck">
          From local dev to production cloud. Bundling, optimisation,
          environment configuration, linting, and Lighthouse-verified deployment
          using Vite, Netlify, and Vercel.
        </p>
        <div className="hero-actions">
          <Link to="/deployment" className="btn-fill">Deployment Guide →</Link>
          <Link to="/products"   className="btn-outline">View Products</Link>
        </div>
      </section>

      {/* Environment info banner */}
      {debugOn && (
        <div className="env-debug-banner">
          <span className="edb-label">DEBUG</span>
          <span>App: <strong>{appTitle}</strong></span>
          <span>Env: <strong>{appEnv}</strong></span>
          <span>API: <strong>{import.meta.env.VITE_PRODUCTS_API}</strong></span>
          <span>Analytics: <strong>{import.meta.env.VITE_ENABLE_ANALYTICS}</strong></span>
        </div>
      )}

      {/* Topic grid — like magazine article cards */}
      <section className="topic-section">
        <div className="section-header">
          <h2 className="section-heading">Core Topics</h2>
          <div className="section-rule" />
        </div>
        <div className="topic-grid">
          {TOPICS.map(t => (
            <Link key={t.num} to={t.href} className="topic-card">
              <span className="topic-num">{t.num}</span>
              <div className="topic-body">
                <h3 className="topic-title">{t.title}</h3>
                <p className="topic-sub">{t.sub}</p>
                <p className="topic-desc">{t.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Pull quote */}
      <blockquote className="pull-quote">
        "A well-bundled SPA loads in under 1 second, scores 95+ on Lighthouse,
        and redeploys in under 60 seconds — none of this requires magic, just
        correct configuration."
      </blockquote>

    </div>
  );
}
