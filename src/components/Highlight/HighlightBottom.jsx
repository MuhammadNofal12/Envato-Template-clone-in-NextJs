"use client";

import "./Highlight.css";

import {
  bottomLeftHighlights,
  bottomRightHighlights,
} from "./highlightData";

export default function HighlightBottom() {
  return (
    <section className="highlight-bottom">
      <div className="container-outer">
        <div className="row">

          {/* Left Column */}
          <div className="col-lg-5 col-md-5 col-sm-5">
            {bottomLeftHighlights.map((item, index) => (
              <div
                className="highlight-inner animated fadeInLeft"
                key={index}
              >
                <img src={item.image} alt={item.title} />

                <div
                  className={`block-content style1 ${
                    item.className || ""
                  }`}
                >
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}

            {/* Decorative Image */}
            <div className="vendor-decoration">
              <img
                src="/images/demo/under-bg3.JPG"
                alt="Decoration"
              />
            </div>

          </div>

          {/* Right Column */}
          <div className="col-lg-7 col-md-7 col-sm-7 clearfix">
            {bottomRightHighlights.map((item, index) => (
              <div
                className="highlight-inner pull-right animated fadeInRight"
                key={index}
              >
                <img src={item.image} alt={item.title} />

                <div className="block-content style1">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}