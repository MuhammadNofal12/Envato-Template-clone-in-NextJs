"use client";

import "./BannerFooter.css";

export default function BannerFooter() {
  return (
    <section className="banner-footer">
      <div className="container-outer">
        <div className="banner-footer-inner">

          <p className="animated fadeInDown">
            You are at the right step now
          </p>

          <h3 className="animated fadeInLeft">
            Purchase The E-come
            <br />
            &amp; Create Beautiful Online Stores
          </h3>

          <a
            href="https://themeforest.net/item/ecome-multipurpose-html-template-for-electronics-store/21919569?ref=engotheme"
            target="_blank"
            rel="noopener noreferrer"
            className="animated fadeInUp banner-btn"
          >
            <span className="cart-icon">🛒</span>
            Buy E-Come Now
          </a>

        </div>
      </div>
    </section>
  );
}