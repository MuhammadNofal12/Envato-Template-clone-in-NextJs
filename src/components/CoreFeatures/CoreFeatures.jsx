"use client";

import "./CoreFeatures.css";
import features from "./featureData";

export default function CoreFeatures() {
  return (
    <section className="feature-wrap" id="features">
      <div className="container-inner">

        <div className="block-content style3">
          <h4>Core Features</h4>

          <p>
            E-come comes with a lot of features, we have so many of them it
            would take you too much time to read about our features!
            <br />
            We decided to make a quick list of the main features, check the
            pages to see the features in action.
          </p>
        </div>

      </div>

      <div className="container-inner">

        <ul className="grid-icon">
          {features.map((feature, index) => (
            <li key={index}>
              <img
                src={feature.image}
                alt={feature.title}
              />

              <h6>
                {feature.title}
                <br />
                {feature.subtitle}
              </h6>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}