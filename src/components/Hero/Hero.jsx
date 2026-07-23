import "./Hero.css";

export default function Hero() {
  return (
    <section className="banner-content">
      <div className="container-outer">
        <a href="#">
          <img
            src="https://landing.engotheme.com/html/ecome/assets/images/logo.png"
            alt="logo"
          />
        </a>

        <h1>
          E-come | Multi-Purpose HTML Template
          <br />
          for Electronics Store
        </h1>

        <a
          href="https://landing.engotheme.com/html/ecome/demo/home1.html"
          target="_blank"
          rel="noopener noreferrer"
          className="explore-btn"
        >
          Explore Demo
        </a>
      </div>
    </section>
  );
}