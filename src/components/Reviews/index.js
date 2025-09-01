import React from "react";
import "./index.css";

export default function Reviews() {
  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>
      <div className="review-card">
        <p>⭐⭐⭐⭐⭐</p>
        <p>"Amazing quality honey! Worth every penny."</p>
        <small>- Sarah J.</small>
      </div>
      <div className="review-card">
        <p>⭐⭐⭐⭐⭐</p>
        <p>"Best Manuka honey I’ve ever tried."</p>
        <small>- David R.</small>
      </div>
      <div className="review-card">
        <p>⭐⭐⭐⭐⭐</p>
        <p>"Great taste, authentic product, fast delivery."</p>
        <small>- Priya D.</small>
      </div>
    </section>
  );
}