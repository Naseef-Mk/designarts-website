import React, { useEffect, useRef, useState } from "react";

const mapLink =
  "https://www.google.com/maps/place/DESIGN+ARTS/@17.0178405,54.1067859,17z/data=!4m6!3m5!1s0x3dd3dfe9dd898d31:0xb2395d56cbd8e3a9!8m2!3d17.0178405!4d54.1067859!16s%2Fg%2F11f3vgd2m7";
const shopPhoto =
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4FzE76xcfiX4IXJmreIsc-jPYz3NxE1varPRBox8ws7PgeCCLdlpJgEWOjISo3QG7w_ejc5omZoSAJW2fqCBy2RhQiFfOB9B4i_R3jkbutKs7UX1SGOqMv3SzjAjS_Ehvl8p_f=w1200-h1600-k-no";
const modelPhoto =
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7htNxKxut2P1e-Zne6kHpWDFSFgYV3UnkZUqVgoSHgcBB1ITS6vTZLAio7EPr8HzD_vZYhlSeMCqtlZmxDqBAK1XI1zxFtPFMvOXiP7fA9ezKYEeaFTyVIE_5bxSKUfji-6W5q=w1200-h900-k-no";

const galleryItems = [
  {
    id: 1,
    category: "Calligraphy",
    title: "Words with a life of their own",
    image: shopPhoto,
    alt: "The DESIGN ARTS storefront, with its Arabic and English calligraphy sign",
    shape: "tall",
    year: "SALALAH · 2024",
  },
  {
    id: 2,
    category: "Art & objects",
    title: "A study in form",
    image: modelPhoto,
    alt: "An architectural model displayed inside the DESIGN ARTS shop",
    shape: "wide",
    year: "INSIDE THE SHOP",
  },
  {
    id: 3,
    category: "Framed art",
    title: "Stories, held in a frame",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1100&q=85",
    alt: "A classic portrait painting in a gallery",
    shape: "square",
    year: "ART FOR EVERY DAY",
  },
  {
    id: 4,
    category: "Art & objects",
    title: "Color, texture, feeling",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1100&q=85",
    alt: "Vibrant abstract artwork on a gallery wall",
    shape: "tall",
    year: "A CLOSER LOOK",
  },
  {
    id: 5,
    category: "Calligraphy",
    title: "The beauty of the written line",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1100&q=85",
    alt: "Expressive contemporary painting with flowing lines",
    shape: "wide",
    year: "MADE TO BE LIVED WITH",
  },
];

const filters = ["All pieces", "Calligraphy", "Framed art", "Art & objects"];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow-icon arrow-icon--diagonal" : "arrow-icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function Mark({ light = false }) {
  return (
    <a className={`brand${light ? " brand--light" : ""}`} href="#home" aria-label="DESIGN ARTS home">
      <span className="brand__monogram">D<span>A</span></span>
      <span className="brand__name">DESIGN <b>ARTS</b></span>
    </a>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All pieces");
  const [selectedItem, setSelectedItem] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursor, setCursor] = useState({ x: -200, y: -200 });
  const heroImageRef = useRef(null);

  const visibleItems =
    activeFilter === "All pieces"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (heroImageRef.current) {
        const offset = Math.min(window.scrollY * 0.12, 72);
        heroImageRef.current.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
      }
    };
    const onPointerMove = (event) => {
      setCursor({ x: event.clientX, y: event.clientY });
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", Boolean(selectedItem));
    return () => document.body.classList.remove("modal-open");
  }, [selectedItem]);

  const openNextItem = (direction) => {
    const currentIndex = visibleItems.findIndex((item) => item.id === selectedItem?.id);
    const nextIndex = (currentIndex + direction + visibleItems.length) % visibleItems.length;
    setSelectedItem(visibleItems[nextIndex]);
  };

  return (
    <div className="site-shell">
      <div
        className="cursor-glow"
        style={{ "--cursor-x": `${cursor.x}px`, "--cursor-y": `${cursor.y}px` }}
        aria-hidden="true"
      />
      <div className="grain" aria-hidden="true" />

      <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
        <Mark />
        <button
          className={`menu-toggle${menuOpen ? " menu-toggle--open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
          <a href="#collection" onClick={() => setMenuOpen(false)}>The collection</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#visit" onClick={() => setMenuOpen(false)}>Find us</a>
          <a className="nav-cta" href="tel:+96893563911">
            Get in touch <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero__copy">
            <div className="eyebrow hero__eyebrow">
              <span className="eyebrow__line" />
              <span>AN ART SHOP IN SALALAH</span>
            </div>
            <h1>
              Art, with
              <br />
              a little <em>soul.</em>
            </h1>
            <p className="hero__description">
              A meeting place for beautiful things, expressive calligraphy and the stories we choose to live with.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#collection">
                Explore the collection <ArrowIcon />
              </a>
              <a className="text-link" href={mapLink} target="_blank" rel="noreferrer">
                Come visit us <span className="text-link__arrow">↗</span>
              </a>
            </div>
            <div className="hero__proof">
              <div className="rating-stars" aria-label="Rated 4.8 out of 5">
                ★★★★★
              </div>
              <span><strong>4.8</strong> from 10 Google reviews</span>
            </div>
            <span className="hero__index">01 <i /> 04</span>
          </div>

          <div className="hero__visual">
            <div className="hero__image-wrap">
              <img
                ref={heroImageRef}
                className="hero__image"
                src={shopPhoto}
                alt="DESIGN ARTS storefront with calligraphy signage and framed works"
              />
              <div className="hero__image-shade" />
              <span className="hero__image-caption">A corner of Salalah, a world of art.</span>
            </div>
            <div className="hero__stamp" aria-hidden="true">
              <span>ART · CALLIGRAPHY · SALALAH</span>
              <b>DA</b>
              <span>EST. WITH A LOVE FOR ART</span>
            </div>
            <div className="hero__vertical">DESIGN ARTS — SALALAH, OMAN</div>
          </div>
          <a className="scroll-cue" href="#collection">
            <span>SCROLL TO DISCOVER</span>
            <span className="scroll-cue__line" />
          </a>
        </section>

        <section className="ticker" aria-label="What you'll find">
          <div className="ticker__track">
            {[0, 1].map((copy) => (
              <div className="ticker__group" key={copy} aria-hidden={copy === 1}>
                <span>ART THAT SPEAKS</span><i>✳</i>
                <span>CALLIGRAPHY WITH CHARACTER</span><i>✳</i>
                <span>MADE TO BE LIVED WITH</span><i>✳</i>
                <span>ROOTED IN SALALAH</span><i>✳</i>
              </div>
            ))}
          </div>
        </section>

        <section className="collection section-pad" id="collection">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow"><span className="eyebrow__line" /> A FEW THINGS WE LOVE</div>
              <h2>Art has a way<br />of <em>finding you.</em></h2>
            </div>
            <p className="section-heading__aside">
              Step inside our little corner of Salalah. Discover expressive lines, considered details and art that feels like you.
            </p>
          </div>

          <div className="filter-row reveal" role="group" aria-label="Filter the collection">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-chip${activeFilter === filter ? " filter-chip--active" : ""}`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
            <span className="filter-row__count">{visibleItems.length.toString().padStart(2, "0")} / 05</span>
          </div>

          <div className="gallery-grid">
            {visibleItems.map((item, index) => (
              <button
                className={`gallery-card gallery-card--${item.shape} reveal`}
                key={item.id}
                style={{ "--reveal-delay": `${Math.min(index * 70, 280)}ms` }}
                onClick={() => setSelectedItem(item)}
                aria-label={`View ${item.title}`}
              >
                <span className="gallery-card__image-wrap">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span className="gallery-card__overlay" />
                  <span className="gallery-card__view">View piece <ArrowIcon diagonal /></span>
                </span>
                <span className="gallery-card__meta">
                  <span className="gallery-card__category">{item.category}</span>
                  <span className="gallery-card__title">{item.title}</span>
                  <span className="gallery-card__year">{item.year}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="gallery-note reveal">
            A visual starting point inspired by the shop. Call or visit DESIGN ARTS to see the current collection.
          </p>
        </section>

        <section className="story section-pad" id="story">
          <div className="story__image reveal">
            <img src={modelPhoto} alt="A small architectural model on display inside the shop" loading="lazy" />
            <span className="story__image-tag">A CLOSER LOOK <i>✳</i></span>
          </div>
          <div className="story__copy reveal">
            <div className="eyebrow"><span className="eyebrow__line" /> OUR LITTLE CORNER</div>
            <h2>Come for the art.<br />Stay for the <em>feeling.</em></h2>
            <p>
              DESIGN ARTS is an independent art shop on Al Qawf Street in Salalah. From calligraphy at the door to the framed works within, there’s always something worth taking a closer look at.
            </p>
            <a className="text-link text-link--gold" href={mapLink} target="_blank" rel="noreferrer">
              Find your way here <ArrowIcon diagonal />
            </a>
            <div className="review-card">
              <div className="review-card__top">
                <span className="review-card__stars">★★★★★</span>
                <span className="review-card__source">GOOGLE REVIEW</span>
              </div>
              <blockquote>“Art works are very nice.”</blockquote>
              <span className="review-card__rating">Rated 4.8 by our visitors <span>↗</span></span>
            </div>
          </div>
        </section>

        <section className="visit section-pad" id="visit">
          <div className="visit__top reveal">
            <div>
              <div className="eyebrow"><span className="eyebrow__line" /> YOUR NEXT LITTLE DISCOVERY</div>
              <h2>We’ll leave<br />the light <em>on.</em></h2>
            </div>
            <p>Come by, take your time, and find the piece that feels like it was waiting for you.</p>
          </div>
          <div className="visit__details reveal">
            <div className="visit__map">
              <a href={mapLink} target="_blank" rel="noreferrer" aria-label="Open DESIGN ARTS in Google Maps">
                <div className="map-art">
                  <span className="map-art__grid" />
                  <span className="map-art__route map-art__route--one" />
                  <span className="map-art__route map-art__route--two" />
                  <span className="map-art__water" />
                  <span className="map-art__pin"><span>DA</span></span>
                  <span className="map-art__label">AL QAWF ST</span>
                  <span className="map-art__map-cta">OPEN IN MAPS <ArrowIcon diagonal /></span>
                </div>
              </a>
            </div>
            <div className="visit__info">
              <div className="visit__info-block">
                <span className="visit__label">COME FIND US</span>
                <p>Al Qawf Street<br />Salalah, Oman</p>
                <a className="text-link text-link--gold" href={mapLink} target="_blank" rel="noreferrer">
                  Get directions <ArrowIcon diagonal />
                </a>
              </div>
              <div className="visit__info-block">
                <span className="visit__label">DROP US A LINE</span>
                <a className="visit__phone" href="tel:+96893563911">+968 9356 3911</a>
                <span className="visit__subtext">We’d love to hear from you.</span>
              </div>
              <div className="visit__info-block visit__hours">
                <span className="visit__label">OPEN THROUGH THE WEEK</span>
                <div><span>Saturday — Thursday</span><span>9 am — 10 pm</span></div>
                <div><span>Friday</span><span>3 pm — 10 pm</span></div>
                <span className="visit__subtext">Hours listed on Google Maps.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__main">
          <div>
            <Mark light />
            <p>Art with a little soul.<br />Made to feel right at home.</p>
          </div>
          <div className="footer__right">
            <span>GOOD ART, GOOD COMPANY.</span>
            <a href={mapLink} target="_blank" rel="noreferrer">SALALAH, OMAN <ArrowIcon diagonal /></a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} DESIGN ARTS</span>
          <span>MADE WITH A LOVE FOR ART <i>✳</i></span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

      {selectedItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
        >
          <button className="lightbox__close" onClick={() => setSelectedItem(null)} aria-label="Close image">×</button>
          <button
            className="lightbox__arrow lightbox__arrow--prev"
            onClick={(event) => { event.stopPropagation(); openNextItem(-1); }}
            aria-label="Previous image"
          >←</button>
          <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <img src={selectedItem.image} alt={selectedItem.alt} />
            <figcaption>
              <span>{selectedItem.category}</span>
              <strong>{selectedItem.title}</strong>
            </figcaption>
          </figure>
          <button
            className="lightbox__arrow lightbox__arrow--next"
            onClick={(event) => { event.stopPropagation(); openNextItem(1); }}
            aria-label="Next image"
          >→</button>
        </div>
      )}
    </div>
  );
}

export default App;
