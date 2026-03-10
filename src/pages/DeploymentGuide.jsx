import React, { useState } from 'react';

const appEnv  = import.meta.env.VITE_APP_ENV   || 'development';
const apiBase = import.meta.env.VITE_API_BASE_URL;
const envTitle = import.meta.env.VITE_APP_TITLE;

const SECTIONS = [
  {
    id: 'bundling',
    num: '§ 1',
    title: 'Bundling with Vite',
    content: `Vite uses Rollup for production builds. During development, Vite serves files via native ES modules — no bundling needed. For production (\`npm run build\`), Rollup bundles everything into optimised chunks.

The output lives in \`dist/\`:
  dist/index.html            ← Entry point
  dist/assets/js/main-[hash].js
  dist/assets/js/react-vendor-[hash].js
  dist/assets/js/router-vendor-[hash].js
  dist/assets/css/index-[hash].css

The \`[hash]\` suffix changes only when the file's content changes, enabling aggressive caching.`,
    cmd: 'npm run build\nnpx vite build --mode production',
    note: 'Run `npm run preview` to serve the dist/ folder locally and verify the production build before deploying.',
  },
  {
    id: 'treeshaking',
    num: '§ 2',
    title: 'Tree-shaking & Minification',
    content: `Tree-shaking removes exports that are imported but never used. It requires ES modules (import/export syntax) — CommonJS (require) cannot be tree-shaken.

Rollup analyses the import graph statically and eliminates dead code. For example, if you import \`{ parseISO }\` from date-fns but never call it, it gets removed.

Minification is handled by Terser (configured in vite.config.js):
  • Renames variables to single letters
  • Removes comments and whitespace  
  • Inlines small functions
  • Removes unreachable code`,
    note: 'Verify tree-shaking is working by inspecting bundle size with: npx vite-bundle-visualizer',
  },
  {
    id: 'env',
    num: '§ 3',
    title: 'Environment Variables',
    content: `Vite exposes environment variables via \`import.meta.env\`. Only variables prefixed with \`VITE_\` are embedded into the client bundle.

File loading order (later files override earlier):
  .env                ← Always loaded
  .env.development    ← Loaded in dev mode
  .env.production     ← Loaded in production mode
  .env.local          ← Never committed to git

Current runtime values (read from active .env):`,
    envValues: [
      ['VITE_APP_TITLE',         envTitle],
      ['VITE_APP_ENV',           appEnv],
      ['VITE_API_BASE_URL',      apiBase],
      ['VITE_ENABLE_ANALYTICS',  import.meta.env.VITE_ENABLE_ANALYTICS],
      ['VITE_ENABLE_DEBUG_PANEL',import.meta.env.VITE_ENABLE_DEBUG_PANEL],
    ],
    note: 'SECRET_API_KEY (no VITE_ prefix) is NOT shown here — it stays server-side only.',
  },
  {
    id: 'linting',
    num: '§ 4',
    title: 'Linting & Formatting',
    content: `ESLint catches logical errors and enforces code patterns. Prettier enforces consistent formatting (indentation, quotes, semicolons).

Both should run in CI before every deploy. Configure a pre-commit hook with lint-staged + husky to enforce quality locally too.`,
    cmd: 'npm run lint          # check for lint errors\nnpm run lint:fix      # auto-fix safe issues\nnpm run format        # format all src files with Prettier',
    note: 'See .eslintrc.cjs and .prettierrc in the project root for all rules.',
  },
  {
    id: 'netlify',
    num: '§ 5',
    title: 'Deploying to Netlify',
    content: `Steps to deploy:
  1. Push code to GitHub (or GitLab/Bitbucket)
  2. Go to netlify.com → "Add new site" → "Import from Git"
  3. Select your repo — Netlify reads netlify.toml automatically
  4. Add environment variables: Site → Environment variables
  5. Every push to main triggers an auto-deploy

The critical part is the SPA redirect rule in netlify.toml:
  [[redirects]]
    from   = "/*"
    to     = "/index.html"
    status = 200

Without this, refreshing on /products/5 returns a 404 because there is no physical file at that path — the server doesn't know React Router handles it.`,
    cmd: '# Manual CLI deploy (optional)\nnpm install -g netlify-cli\nnetlify login\nnetlify deploy --prod --dir=dist',
  },
  {
    id: 'vercel',
    num: '§ 6',
    title: 'Deploying to Vercel',
    content: `Steps to deploy:
  1. Push code to GitHub
  2. Go to vercel.com → "New Project" → import your repo
  3. Vercel auto-detects Vite; reads vercel.json for rewrites
  4. Add env vars in: Project Settings → Environment Variables
  5. Every push deploys a preview URL; merges to main go to production

The vercel.json rewrite rule does the same job as Netlify's redirect:
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]`,
    cmd: '# Manual CLI deploy (optional)\nnpm install -g vercel\nvercel login\nvercel --prod',
  },
  {
    id: 'lighthouse',
    num: '§ 7',
    title: 'Lighthouse Performance Audit',
    content: `Lighthouse measures 4 categories. Target scores for production:

  ● Performance     90+  → Fast load, no render-blocking resources
  ● Accessibility   90+  → ARIA labels, contrast ratios, semantic HTML
  ● Best Practices  90+  → HTTPS, no deprecated APIs, secure headers
  ● SEO             90+  → Meta tags, robots.txt, canonical links

Common performance wins:
  • Code split large libraries (manualChunks in vite.config.js ✓)
  • Lazy-load images (loading="lazy" on <img> ✓)
  • Preconnect to font origins (in index.html ✓)
  • Set Cache-Control headers (in netlify.toml ✓)
  • Serve compressed assets (Netlify/Vercel do this automatically)`,
    cmd: '# Run Lighthouse from CLI\nnpm install -g lighthouse\nlighthouse https://your-site.netlify.app --output html --view',
  },
];

export default function DeploymentGuide() {
  const [active, setActive] = useState('bundling');
  const section = SECTIONS.find(s => s.id === active);

  return (
    <div className="page page-anim">
      <div className="page-masthead">
        <div>
          <p className="eyebrow">Experiment 10 · Core Topic</p>
          <h1 className="page-title">Deployment Guide</h1>
          <p className="page-sub">Bundling → Optimisation → Configuration → Deployment → Audit</p>
        </div>
      </div>

      <div className="guide-layout">
        {/* TOC */}
        <nav className="guide-toc">
          {SECTIONS.map(s => (
            <button
              key={s.id}
              className={`toc-item ${active === s.id ? 'active' : ''}`}
              onClick={() => setActive(s.id)}
            >
              <span className="toc-num">{s.num}</span>
              <span className="toc-title">{s.title}</span>
            </button>
          ))}
        </nav>

        {/* Section content */}
        <article className="guide-article">
          <header className="article-header">
            <span className="article-num">{section.num}</span>
            <h2 className="article-title">{section.title}</h2>
          </header>

          <div className="article-rule" />

          <p className="article-body" style={{ whiteSpace: 'pre-wrap' }}>{section.content}</p>

          {/* Live env values */}
          {section.envValues && (
            <div className="env-table-wrap">
              <table className="env-table">
                <thead><tr><th>Variable</th><th>Value (current env)</th></tr></thead>
                <tbody>
                  {section.envValues.map(([k, v]) => (
                    <tr key={k}>
                      <td><code>{k}</code></td>
                      <td><code className="env-val">{String(v ?? '(not set)')}</code></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Commands */}
          {section.cmd && (
            <pre className="cmd-block"><code>{section.cmd}</code></pre>
          )}

          {/* Note */}
          {section.note && (
            <div className="article-note">
              <span className="note-label">Note</span>
              <p>{section.note}</p>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
