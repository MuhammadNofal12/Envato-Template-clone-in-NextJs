"use client";

import { useState } from "react";
import "./DemoTabs.css";

import {
  tabs,
  demoItems,
  shopItems,
  categoryItems,
  productLayoutItems,
  productTypeItems,
  pagesItems,
  blogItems,
  otherPagesItems,
} from "./demoData";

export default function DemoTabs() {
  const [activeTab, setActiveTab] = useState("Demo");

  let currentItems = [];

  switch (activeTab) {
    case "Demo":
      currentItems = demoItems;
      break;

    case "Shop Layout":
      currentItems = shopItems;
      break;

    case "Categories":
      currentItems = categoryItems;
      break;

    case "Product Layout":
      currentItems = productLayoutItems;
      break;

    case "Product Type":
      currentItems = productTypeItems;
      break;

    case "Pages":
      currentItems = pagesItems;
      break;

    case "Blog":
      currentItems = blogItems;
      break;

    case "Other Pages":
      currentItems = otherPagesItems;
      break;

    default:
      currentItems = [];
  }

  return (
    <section id="demo" className="tab-wrap">
      <div className="container-outer">
        <div className="ecome-tabs">

          {/* Tabs */}

          <ul className="tab-link">

            {tabs.map((tab) => (
              <li
                key={tab}
                className={activeTab === tab ? "active" : ""}
              >
                <button
                  type="button"
                  className="tab-btn"
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              </li>
            ))}

          </ul>

          {/* Cards */}

          <div className="tab-container">

            <div className="tab-panel active">

              <div className="row">

                {currentItems.map((item) => (

                  <div
                    key={item.title}
                    className="col-sm-6 col-md-4 col-lg-4 mb-5"
                  >

                    <div className="demo-item">

                      <div className="demo-thumb-wrap">

                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                        >

                          <div
                            className="demo-thumb"
                            style={{
                              backgroundImage: `url(${item.image})`,
                            }}
                          ></div>

                        </a>

                      </div>

                      <h4 className="demo-title">

                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {item.title}
                        </a>

                      </h4>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}