import React from 'react';
import { useOutletContext } from 'react-router-dom';

export function ProductOverview() {
  const { product } = useOutletContext();
  return (
    <div className="nested-content page-anim">
      <div className="overview-grid">
        {[['Price', `$${product.price}`], ['Discount', `${product.discountPercentage}%`], ['Stock', `${product.stock}`], ['Rating', `${product.rating}/5`], ['Min Order', `${product.minimumOrderQuantity||1}`], ['Warranty', product.warrantyInformation||'N/A']].map(([k,v])=>(
          <div key={k} className="ov-cell"><span className="ov-label">{k}</span><strong className="ov-val">{v}</strong></div>
        ))}
      </div>
    </div>
  );
}

export function ProductReviews() {
  const { product } = useOutletContext();
  const reviews = product.reviews || [];
  return (
    <div className="nested-content page-anim">
      {reviews.length === 0
        ? <p className="muted">No reviews.</p>
        : reviews.map((r, i) => (
            <div key={i} className="review-item">
              <div className="review-meta">
                <strong>{r.reviewerName}</strong>
                <span className="stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                <span className="muted">{new Date(r.date).toLocaleDateString()}</span>
              </div>
              <p className="review-text">{r.comment}</p>
            </div>
          ))
      }
    </div>
  );
}

export function ProductSpecs() {
  const { product } = useOutletContext();
  const d = product.dimensions;
  return (
    <div className="nested-content page-anim">
      <table className="specs-table">
        <tbody>
          {[['SKU', product.sku], ['Weight', product.weight ? `${product.weight}g` : '—'], ...(d ? [['W×H×D', `${d.width}×${d.height}×${d.depth} cm`]] : []), ['Shipping', product.shippingInformation], ['Returns', product.returnPolicy]].filter(([,v])=>v).map(([k,v])=>(
            <tr key={k}><td className="spec-key">{k}</td><td className="spec-val">{v}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
