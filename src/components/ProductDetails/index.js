import React, { useState } from "react";
import "./index.css";

export default function ProductDetails() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <section className="product-page">
      {/* LEFT: Image Gallery */}
      <div className="product-left">
        <img
          src="https://i.postimg.cc/QMfYWw5V/Screenshot-2025-08-30-162319.png"
          alt="Manuka Honey"
          className="main-img"
        />

        <div className="gallery">
          <img
            src="https://i.postimg.cc/7hqZ5Cyg/Screenshot-2025-08-30-170411.png"
            alt="thumb"
          />
        </div>
      </div>

      {/* RIGHT: Product Info */}
      <div className="product-right">
        <h1>
          Manuka Honey UMF 24+ MGO 1122+
          <button
            className="info-btn"
            onClick={() => setShowPopup(true)}
          >
            What is UMF & MGO?
          </button>
        </h1>

        <p className="rating">⭐⭐⭐⭐⭐ (120 Reviews)</p>

        <p className="desc">
          For those times in life when quality comes first. This pure UMF™ 24+
          Manuka Honey is powerfully active, sourced from wild and rugged
          locations around Aotearoa New Zealand and great for almost all uses. It
          has a full, delicious flavour and your body will love you for it.
        </p>

        {/* Badges */}
        <div className="badges">
          <img src="https://i.postimg.cc/tTr9Z5tp/Screenshot-2025-08-30-193358.png" alt="badge" className="badges" />
        </div>

        {/* Pricing Options */}
        <div className="price-section">
          <p className="primary">PAYMENT OPTIONS (SELECT ONE)</p>
          <img src="https://i.postimg.cc/63zpVwws/Screenshot-2025-08-30-193201.png" alt="payment" />
        </div>
        <div className="quantity">
          <img src="https://i.postimg.cc/9X7WFGw5/Screenshot-2025-08-30-193221.png" alt="select" />
          <img src="https://i.postimg.cc/br1cHcK0/Screenshot-2025-08-30-200153.png" alt="select" />
        </div>

        {/* Bundle Section */}
        <div className="bundle">
          <img src="https://i.postimg.cc/ryZtv6Ry/Screenshot-2025-08-30-200648.png" alt="bundle" />
        </div>

        <div className="bundle">
          <img src="https://i.postimg.cc/d3RQQytK/Group-206.png" alt="bundle" />
        </div>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h2>What is UMF & MGO?</h2>
            <p>
              <b>UMF™ (Unique Manuka Factor)</b> is a quality trademark that
              measures the purity and authenticity of real Manuka honey from New
              Zealand.
            </p>
            <p>
              <b>MGO (Methylglyoxal)</b> is the key natural compound responsible
              for Manuka honey’s unique antibacterial properties.
            </p>
            <button
              className="close-btn"
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}