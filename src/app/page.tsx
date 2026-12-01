import Image from "next/image";
import Menu from "./menu";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="shell flex items-center justify-between gap-4">
          <a className="wordmark" href="#" aria-label="Saffron & Stone home">
            <span className="brand-mark" aria-hidden="true">✳</span>
            Saffron &amp; Stone
          </a>
          <nav aria-label="Main navigation">
            <a className="header-link" href="#menu">The Menu <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">Seasonal kitchen</p>
              <h1 id="hero-title">Saffron <em>&amp;</em><br /> Stone</h1>
              <p className="hero-description">
                A table inspired by the seasons, the warmth of spice, and the pleasure of sharing a good meal.
              </p>
              <a className="button button-hero" href="#menu">
                Explore the menu <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-photo">
              <Image
                src="/saffron-table.webp"
                alt="Roasted carrots and fresh herbs on handmade ceramic at a warmly lit table"
                fill
                preload
                sizes="(max-width: 720px) 92vw, (max-width: 1220px) 52vw, 620px"
              />
            </div>
          </div>
        </section>

        <Menu />
      </main>

      <footer className="site-footer">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          <a href="#" className="wordmark"><span className="brand-mark" aria-hidden="true">✳</span> Saffron &amp; Stone</a>
          <a className="header-link" href="#menu">Back to menu <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
