"use client";

import "./Highlight.css";

import {
  leftHighlights,
  rightHighlights,
} from "./highlightData";

export default function Highlight() {
  return (
    <section className="highlight-wrap">

      <div className="highlight-top">

        <div className="container-outer">

          <div className="row">

            {/* Left Side */}

            <div className="col-lg-7 col-md-7 col-sm-7">

              {leftHighlights.map((item) => (
                <div
                  key={item.title}
                  className={`highlight-inner fadeInLeft animated ${item.className || ""}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <div className="block-content style1">
                    <h4>{item.title}</h4>

                    <p>{item.description}</p>
                  </div>
                </div>
              ))}

            </div>

            {/* Right Side */}

            {/* <div className="col-lg-4 col-lg-offset-1 col-md-5 col-sm-5 pt-310">

              {rightHighlights.map((item) => (
                <div
                  key={item.title}
                  className="highlight-inner"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <div className="block-content style1">
                    <h4>{item.title}</h4>

                    <p>{item.description}</p>
                  </div>
                </div>
              ))}

            </div> */}

          <div className="col-lg-4 col-lg-offset-1 col-md-5 col-sm-5">
  {rightHighlights.map((item, index) => (
    <div
      key={index}
      className={`highlight-inner fadeInRight animated ${item.className}`}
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

      </div>

    </section>
  );
}