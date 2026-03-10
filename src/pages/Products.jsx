import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API = import.meta.env.VITE_PRODUCTS_API || 'https://dummyjson.com/products';
const cache = {};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [search, setSearch]     = useState('');

  useEffect(() => {
    let active = true;
    if (cache.all) { setProducts(cache.all); setLoading(false); return; }
    fetch(`${API}?limit=24`)
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(d => { cache.all = d.products; if (active) { setProducts(d.products); setLoading(false); } })
      .catch(e => { if (active) { setError(e.message); setLoading(false); } });
    return () => { active = false; };
  }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    (p.brand || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page page-anim">
      <div className="page-masthead">
        <div>
          <p className="eyebrow">Route: /products</p>
          <h1 className="page-title">Product Catalogue</h1>
        </div>
        <input className="search-field" placeholder="Search…" value={search}
          onChange={e => setSearch(e.target.value)} aria-label="Search products" />
      </div>

      {error && <p className="error-note">⚠ {error}</p>}

      {loading
        ? <div className="product-grid">
            {Array.from({ length: 12 }).map((_, i) => <div key={i} className="product-skel"><div className="skel-img shimmer"/><div className="skel-lines"><div className="skel-line shimmer"/><div className="skel-line short shimmer"/></div></div>)}
          </div>
        : <div className="product-grid">
            {filtered.map(p => (
              <Link key={p.id} to={`/products/${p.id}`} className="product-card">
                <div className="pc-img"><img src={p.thumbnail} alt={p.title} loading="lazy" /></div>
                <div className="pc-body">
                  <p className="pc-brand">{p.brand}</p>
                  <h3 className="pc-title">{p.title}</h3>
                  <p className="pc-price">${p.price}</p>
                </div>
              </Link>
            ))}
          </div>
      }
      <p className="count-line">{filtered.length} of {products.length} products</p>
    </div>
  );
}
