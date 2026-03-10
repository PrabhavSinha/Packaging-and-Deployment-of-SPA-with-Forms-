import React, { useState, useEffect } from 'react';
import { useParams, Link, NavLink, Outlet } from 'react-router-dom';

const API = import.meta.env.VITE_PRODUCTS_API || 'https://dummyjson.com/products';
const dc = {};

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    if (dc[id]) { setProduct(dc[id]); setLoading(false); return; }
    fetch(`${API}/${id}`)
      .then(r => { if (!r.ok) throw new Error('Not found'); return r.json(); })
      .then(d => { dc[id] = d; if (active) { setProduct(d); setLoading(false); } })
      .catch(e => { if (active) { setError(e.message); setLoading(false); } });
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="page page-anim"><div className="detail-skel"><div className="skel-img-lg shimmer"/><div className="skel-lines">{[90,60,80,50,40].map((w,i)=><div key={i} className="skel-line shimmer" style={{width:`${w}%`}}/>)}</div></div></div>;
  if (error) return <div className="page page-anim"><p className="error-note">{error} — <Link to="/products">Back</Link></p></div>;

  const disc = product.price - (product.price * product.discountPercentage) / 100;

  return (
    <div className="page page-anim">
      <Link to="/products" className="back-crumb">← Products</Link>

      <div className="detail-spread">
        <div className="detail-gallery">
          <img src={product.images?.[0] || product.thumbnail} alt={product.title} />
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          {product.brand && <p className="detail-brand">{product.brand}</p>}
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-desc">{product.description}</p>
          <div className="detail-price-row">
            <span className="price-main">${disc.toFixed(2)}</span>
            {product.discountPercentage > 0 && <span className="price-was">${product.price}</span>}
            <span className="price-rating">★ {product.rating}</span>
          </div>
          <div className="detail-tags">{product.tags?.map(t=><span key={t} className="tag">{t}</span>)}</div>
          <p className="nested-hint">Nested route: <code>/products/{id}/<strong>reviews</strong></code></p>
        </div>
      </div>

      <nav className="nested-nav">
        <NavLink to="."       end className={({isActive})=>`nt ${isActive?'active':''}`}>Overview</NavLink>
        <NavLink to="reviews"    className={({isActive})=>`nt ${isActive?'active':''}`}>Reviews</NavLink>
        <NavLink to="specs"      className={({isActive})=>`nt ${isActive?'active':''}`}>Specs</NavLink>
      </nav>
      <div className="nested-body"><Outlet context={{ product }} /></div>
    </div>
  );
}
