"use client";

import "./ProductVariation.css";

export default function ProductVariation() {
  return (
    <section className="product-page-wrap">
      <div className="container-outer clearfix">

        {/* Heading */}
        <div className="block-content style2">
          <h4>Product Page Variations</h4>

          <p>
            Customize each product variations individually.
            Set the most appropriate
            <br />
            zoom effect, page structure, sidebar position etc.
          </p>
        </div>

        {/* Images */}
        <div className="row">
          <div className="col-sm-8">

            <div className="product-images">

              {/* Floating Image */}
              <img
                className="top-product-img animated fadeInUp"
                src="/images/demo/single-product-bg.jpg"
                alt="Product Preview"
              />

              {/* Main Image */}
              <img
                className="main-product-img animated fadeInUp"
                src="/images/demo/single-product-img.jpg"
                alt="Single Product"
              />

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}