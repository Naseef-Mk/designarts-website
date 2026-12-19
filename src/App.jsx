import React, { useEffect, useRef, useState } from "react";

const mapLink =
  "https://www.google.com/maps/place/DESIGN+ARTS/@17.0178405,54.1067859,17z/data=!4m6!3m5!1s0x3dd3dfe9dd898d31:0xb2395d56cbd8e3a9!8m2!3d17.0178405!4d54.1067859!16s%2Fg%2F11f3vgd2m7";
const shopPhoto =
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4FzE76xcfiX4IXJmreIsc-jPYz3NxE1varPRBox8ws7PgeCCLdlpJgEWOjISo3QG7w_ejc5omZoSAJW2fqCBy2RhQiFfOB9B4i_R3jkbutKs7UX1SGOqMv3SzjAjS_Ehvl8p_f=w1200-h1600-k-no";
const modelPhoto =
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7htNxKxut2P1e-Zne6kHpWDFSFgYV3UnkZUqVgoSHgcBB1ITS6vTZLAio7EPr8HzD_vZYhlSeMCqtlZmxDqBAK1XI1zxFtPFMvOXiP7fA9ezKYEeaFTyVIE_5bxSKUfji-6W5q=w1200-h900-k-no";

const copyByLocale = {
  en: {
    pageTitle: "Art & Calligraphy Shop in Salalah | DESIGN ARTS",
    homeLabel: "DESIGN ARTS home",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    collectionNav: "The collection",
    storyNav: "Our story",
    visitNav: "Find us",
    contactNav: "Get in touch",
    language: "العربية",
    heroEyebrow: "ART & CALLIGRAPHY IN SALALAH",
    heroTitleTop: "Art in",
    heroTitleBottom: "Salalah.",
    heroDescription:
      "Discover DESIGN ARTS, an art and calligraphy shop in Salalah, Oman. Find expressive lines, framed works and details worth a closer look.",
    explore: "Explore the collection",
    comeVisit: "Come visit us",
    ratingAria: "Rated 4.8 out of 5",
    reviewCount: "from 10 Google reviews",
    heroImageAlt: "DESIGN ARTS storefront with calligraphy signage and framed works in Salalah",
    heroImageCaption: "A corner of Salalah, a world of art.",
    stampTop: "ART · CALLIGRAPHY · SALALAH",
    stampBottom: "A LOVE FOR ART",
    vertical: "DESIGN ARTS — SALALAH, OMAN",
    scroll: "SCROLL TO DISCOVER",
    tickerLabel: "What you'll find",
    tickerItems: ["ART THAT SPEAKS", "CALLIGRAPHY WITH CHARACTER", "MADE TO BE LIVED WITH", "ROOTED IN SALALAH"],
    collectionEyebrow: "A FEW THINGS WE LOVE",
    collectionTitleTop: "Art has a way",
    collectionTitleMiddle: "of",
    collectionTitleBottom: "finding you.",
    collectionIntro: "Step inside our little corner of Salalah. Discover expressive lines, considered details and art that feels like you.",
    filterLabel: "Filter the collection",
    filterAll: "All pieces",
    filterCalligraphy: "Calligraphy",
    filterFramed: "Framed art",
    filterObjects: "Art & objects",
    viewPiece: "View piece",
    galleryNote: "A visual starting point inspired by the shop. Call or visit DESIGN ARTS to see the current collection.",
    storyImageAlt: "A small architectural model displayed inside the DESIGN ARTS shop",
    storyImageTag: "A CLOSER LOOK",
    storyEyebrow: "OUR LITTLE CORNER",
    storyTitleTop: "Come for the art.",
    storyTitleBottom: "Stay for the",
    storyTitleEm: "feeling.",
    storyDescription:
      "DESIGN ARTS is an independent art shop on Al Qawf Street in Salalah. From calligraphy at the door to the framed works within, there’s always something worth taking a closer look at.",
    directionsLink: "Find your way here",
    reviewSource: "GOOGLE REVIEW",
    reviewQuote: "“Art works are very nice.”",
    reviewRating: "Rated 4.8 by our visitors",
    visitEyebrow: "YOUR NEXT LITTLE DISCOVERY",
    visitTitleTop: "We’ll leave",
    visitTitleBottom: "the light",
    visitTitleEm: "on.",
    visitDescription: "Come by, take your time, and find the piece that feels like it was waiting for you.",
    mapAria: "Open DESIGN ARTS in Google Maps",
    mapStreet: "AL QAWF ST",
    mapCta: "OPEN IN MAPS",
    addressLabel: "COME FIND US",
    addressStreet: "Al Qawf Street",
    addressCity: "Salalah, Oman",
    getDirections: "Get directions",
    phoneLabel: "DROP US A LINE",
    phoneNote: "We’d love to hear from you.",
    hoursLabel: "OPEN THROUGH THE WEEK",
    weekdays: "Saturday — Thursday",
    regularHours: "9 am — 10 pm",
    friday: "Friday",
    fridayHours: "3 pm — 10 pm",
    hoursNote: "Hours listed on Google Maps.",
    footerTaglineTop: "Art with a little soul.",
    footerTaglineBottom: "Made to feel right at home.",
    footerMotto: "GOOD ART, GOOD COMPANY.",
    footerCity: "SALALAH, OMAN",
    footerEnd: "MADE WITH A LOVE FOR ART",
    backToTop: "BACK TO TOP",
    closeImage: "Close image",
    previousImage: "Previous image",
    nextImage: "Next image",
  },
  ar: {
    pageTitle: "متجر فنون وخط عربي في صلالة | DESIGN ARTS",
    homeLabel: "الصفحة الرئيسية — DESIGN ARTS",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    collectionNav: "المجموعة",
    storyNav: "قصتنا",
    visitNav: "موقعنا",
    contactNav: "تواصل معنا",
    language: "English",
    heroEyebrow: "متجر فنون وخط عربي في صلالة",
    heroTitleTop: "فنٌّ في",
    heroTitleBottom: "صلالة.",
    heroDescription:
      "اكتشفوا DESIGN ARTS، متجر فنون وخط عربي في صلالة، عُمان. خطوط تعبّر عن نفسها، وأعمال مؤطّرة وتفاصيل تستحق التأمل.",
    explore: "اكتشفوا المجموعة",
    comeVisit: "زورونا",
    ratingAria: "التقييم 4.8 من 5",
    reviewCount: "من 10 تقييمات على Google",
    heroImageAlt: "واجهة متجر DESIGN ARTS ولافتة الخط العربي في صلالة",
    heroImageCaption: "ركن من صلالة، وعالم من الفن.",
    stampTop: "فن · خط عربي · صلالة",
    stampBottom: "حبٌّ للفن",
    vertical: "DESIGN ARTS — صلالة، عُمان",
    scroll: "اكتشفوا المزيد",
    tickerLabel: "ما ستجدونه لدينا",
    tickerItems: ["فن يعبّر عنكم", "خط عربي بروح مميزة", "تفاصيل تعيش معكم", "من قلب صلالة"],
    collectionEyebrow: "أشياء نحبها",
    collectionTitleTop: "للفن طريقته",
    collectionTitleMiddle: "في",
    collectionTitleBottom: "الوصول إليكم.",
    collectionIntro: "تفضّلوا إلى ركننا الصغير في صلالة. اكتشفوا خطوطاً معبّرة وتفاصيل مختارة وأعمالاً تشبهكم.",
    filterLabel: "تصفية المجموعة",
    filterAll: "كل الأعمال",
    filterCalligraphy: "الخط العربي",
    filterFramed: "فن مؤطّر",
    filterObjects: "فن وأشياء",
    viewPiece: "شاهدوا العمل",
    galleryNote: "صور استرشادية مستوحاة من أجواء المتجر. اتصلوا أو زوروا DESIGN ARTS للتعرّف على المجموعة الحالية.",
    storyImageAlt: "مجسّم معماري صغير معروض داخل متجر DESIGN ARTS",
    storyImageTag: "نظرة عن قرب",
    storyEyebrow: "ركننا الصغير",
    storyTitleTop: "تعالوا من أجل الفن.",
    storyTitleBottom: "واستمتعوا",
    storyTitleEm: "بالأجواء.",
    storyDescription:
      "DESIGN ARTS متجر فنون مستقل في شارع القوف بصلالة. من الخط العربي على الواجهة إلى الأعمال المؤطّرة في الداخل، ستجدون دائماً ما يستحق نظرة عن قرب.",
    directionsLink: "اعرفوا طريقكم إلينا",
    reviewSource: "تقييم على GOOGLE",
    reviewQuote: "“Art works are very nice.”",
    reviewRating: "تقييمنا 4.8 من زوارنا",
    visitEyebrow: "اكتشافكم القادم",
    visitTitleTop: "نترك",
    visitTitleBottom: "النور",
    visitTitleEm: "مضاءً.",
    visitDescription: "زورونا على مهل، واكتشفوا العمل الذي تشعرون أنه صُمّم لكم.",
    mapAria: "افتحوا موقع DESIGN ARTS على خرائط Google",
    mapStreet: "شارع القوف",
    mapCta: "افتحوا الخرائط",
    addressLabel: "زورونا",
    addressStreet: "Al Qawf Street",
    addressCity: "صلالة، سلطنة عُمان",
    getDirections: "الاتجاهات",
    phoneLabel: "تواصلوا معنا",
    phoneNote: "يسعدنا تواصلكم معنا.",
    hoursLabel: "أوقات العمل طوال الأسبوع",
    weekdays: "السبت — الخميس",
    regularHours: "9 صباحاً — 10 مساءً",
    friday: "الجمعة",
    fridayHours: "3 — 10 مساءً",
    hoursNote: "الأوقات حسب بيانات خرائط Google.",
    footerTaglineTop: "فنٌّ بروح جميلة.",
    footerTaglineBottom: "ومكان يشعر بأنه بيتكم.",
    footerMotto: "فن جميل ورفقة أجمل.",
    footerCity: "صلالة، عُمان",
    footerEnd: "بكل حبٍّ للفن",
    backToTop: "العودة للأعلى",
    closeImage: "إغلاق الصورة",
    previousImage: "الصورة السابقة",
    nextImage: "الصورة التالية",
  },
};

const galleryItems = [
  {
    id: 1,
    category: { en: "Calligraphy", ar: "الخط العربي" },
    title: { en: "Words with a life of their own", ar: "كلمات تنبض بالحياة" },
    image: shopPhoto,
    alt: {
      en: "The DESIGN ARTS storefront, with its Arabic and English calligraphy sign",
      ar: "واجهة DESIGN ARTS مع لافتة الخط العربي والإنجليزي",
    },
    shape: "tall",
    year: { en: "SALALAH · 2024", ar: "صلالة · 2024" },
  },
  {
    id: 2,
    category: { en: "Art & objects", ar: "فن وأشياء" },
    title: { en: "A study in form", ar: "تأمل في التكوين" },
    image: modelPhoto,
    alt: {
      en: "An architectural model displayed inside the DESIGN ARTS shop",
      ar: "مجسّم معماري معروض داخل متجر DESIGN ARTS",
    },
    shape: "wide",
    year: { en: "INSIDE THE SHOP", ar: "داخل المتجر" },
  },
  {
    id: 3,
    category: { en: "Framed art", ar: "فن مؤطّر" },
    title: { en: "Stories, held in a frame", ar: "حكايات في إطار" },
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1100&q=85",
    alt: {
      en: "A classic portrait painting in a gallery",
      ar: "لوحة بورتريه كلاسيكية في معرض فني",
    },
    shape: "square",
    year: { en: "ART FOR EVERY DAY", ar: "فن لكل يوم" },
  },
  {
    id: 4,
    category: { en: "Art & objects", ar: "فن وأشياء" },
    title: { en: "Color, texture, feeling", ar: "لون وملمس وإحساس" },
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1100&q=85",
    alt: {
      en: "Vibrant abstract artwork on a gallery wall",
      ar: "عمل فني تجريدي بألوان زاهية على جدار معرض",
    },
    shape: "tall",
    year: { en: "A CLOSER LOOK", ar: "نظرة عن قرب" },
  },
  {
    id: 5,
    category: { en: "Calligraphy", ar: "الخط العربي" },
    title: { en: "The beauty of the written line", ar: "جمال الخطوط المكتوبة" },
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1100&q=85",
    alt: {
      en: "Expressive contemporary painting with flowing lines",
      ar: "لوحة معاصرة بخطوط انسيابية تعبّر عن الإحساس",
    },
    shape: "wide",
    year: { en: "MADE TO BE LIVED WITH", ar: "تفاصيل تعيش معكم" },
  },
];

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

function Mark({ light = false, isArabic = false }) {
  return (
    <a
      className={`brand${light ? " brand--light" : ""}`}
      href={isArabic ? "/ar/#home" : "/#home"}
      aria-label={copyByLocale[isArabic ? "ar" : "en"].homeLabel}
    >
      <span className="brand__logo">
        <img src="/design-arts-logo.jpg" alt="" />
      </span>
      <span className="brand__name">DESIGN <b>ARTS</b></span>
    </a>
  );
}

function App({ locale }) {
  const isArabic = locale ? locale === "ar" : window.location.pathname.startsWith("/ar");
  const copy = copyByLocale[isArabic ? "ar" : "en"];
  const [activeFilter, setActiveFilter] = useState(copy.filterAll);
  const [selectedItem, setSelectedItem] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursor, setCursor] = useState({ x: -200, y: -200 });
  const heroImageRef = useRef(null);

  const localizedItems = galleryItems.map((item) => ({
    ...item,
    category: item.category[isArabic ? "ar" : "en"],
    title: item.title[isArabic ? "ar" : "en"],
    alt: item.alt[isArabic ? "ar" : "en"],
    year: item.year[isArabic ? "ar" : "en"],
  }));
  const filters = [copy.filterAll, copy.filterCalligraphy, copy.filterFramed, copy.filterObjects];
  const visibleItems =
    activeFilter === copy.filterAll
      ? localizedItems
      : localizedItems.filter((item) => item.category === activeFilter);

  useEffect(() => {
    document.documentElement.lang = isArabic ? "ar-OM" : "en-OM";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.title = copy.pageTitle;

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
  }, [copy.pageTitle, isArabic]);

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
        <Mark isArabic={isArabic} />
        <button
          className={`menu-toggle${menuOpen ? " menu-toggle--open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? copy.menuClose : copy.menuOpen}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label={copy.collectionNav}>
          <a href="#collection" onClick={() => setMenuOpen(false)}>{copy.collectionNav}</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>{copy.storyNav}</a>
          <a href="#visit" onClick={() => setMenuOpen(false)}>{copy.visitNav}</a>
          <a className="nav-cta" href="tel:+96893563911">
            {copy.contactNav} <ArrowIcon diagonal />
          </a>
          <a className="nav-language" href={isArabic ? "/" : "/ar/"} lang={isArabic ? "en-OM" : "ar-OM"}>
            {copy.language}
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero__copy">
            <div className="eyebrow hero__eyebrow">
              <span className="eyebrow__line" />
              <span>{copy.heroEyebrow}</span>
            </div>
            <h1>
              {copy.heroTitleTop}
              <br />
              <em>{copy.heroTitleBottom}</em>
            </h1>
            <p className="hero__description">
              {copy.heroDescription}
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#collection">
                {copy.explore} <ArrowIcon />
              </a>
              <a className="text-link" href={mapLink} target="_blank" rel="noreferrer">
                {copy.comeVisit} <span className="text-link__arrow">↗</span>
              </a>
            </div>
            <div className="hero__proof">
              <div className="rating-stars" aria-label={copy.ratingAria}>
                ★★★★★
              </div>
              <span><strong>4.8</strong> {copy.reviewCount}</span>
            </div>
            <span className="hero__index">01 <i /> 04</span>
          </div>

          <div className="hero__visual">
            <div className="hero__image-wrap">
              <img
                ref={heroImageRef}
                className="hero__image"
                src={shopPhoto}
                alt={copy.heroImageAlt}
              />
              <div className="hero__image-shade" />
              <span className="hero__image-caption">{copy.heroImageCaption}</span>
            </div>
            <div className="hero__stamp" aria-hidden="true">
              <span>{copy.stampTop}</span>
              <b>DA</b>
              <span>{copy.stampBottom}</span>
            </div>
            <div className="hero__vertical">{copy.vertical}</div>
          </div>
          <a className="scroll-cue" href="#collection">
            <span>{copy.scroll}</span>
            <span className="scroll-cue__line" />
          </a>
        </section>

        <section className="ticker" aria-label={copy.tickerLabel}>
          <div className="ticker__track">
            {[0, 1].map((copy) => (
              <div className="ticker__group" key={copy} aria-hidden={copy === 1}>
                {copyByLocale[isArabic ? "ar" : "en"].tickerItems.map((item) => (
                  <React.Fragment key={item}>
                    <span>{item}</span>
                    <i>✳</i>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="collection section-pad" id="collection">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow"><span className="eyebrow__line" /> {copy.collectionEyebrow}</div>
              <h2>{copy.collectionTitleTop}<br />{copy.collectionTitleMiddle} <em>{copy.collectionTitleBottom}</em></h2>
            </div>
            <p className="section-heading__aside">{copy.collectionIntro}</p>
          </div>

          <div className="filter-row reveal" role="group" aria-label={copy.filterLabel}>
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
                aria-label={`${copy.viewPiece}: ${item.title}`}
              >
                <span className="gallery-card__image-wrap">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span className="gallery-card__overlay" />
                  <span className="gallery-card__view">{copy.viewPiece} <ArrowIcon diagonal /></span>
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
            {copy.galleryNote}
          </p>
        </section>

        <section className="story section-pad" id="story">
          <div className="story__image reveal">
            <img src={modelPhoto} alt={copy.storyImageAlt} loading="lazy" />
            <span className="story__image-tag">{copy.storyImageTag} <i>✳</i></span>
          </div>
          <div className="story__copy reveal">
            <div className="eyebrow"><span className="eyebrow__line" /> {copy.storyEyebrow}</div>
            <h2>{copy.storyTitleTop}<br />{copy.storyTitleBottom} <em>{copy.storyTitleEm}</em></h2>
            <p>{copy.storyDescription}</p>
            <a className="text-link text-link--gold" href={mapLink} target="_blank" rel="noreferrer">
              {copy.directionsLink} <ArrowIcon diagonal />
            </a>
            <div className="review-card">
              <div className="review-card__top">
                <span className="review-card__stars">★★★★★</span>
                <span className="review-card__source">{copy.reviewSource}</span>
              </div>
              <blockquote>{copy.reviewQuote}</blockquote>
              <span className="review-card__rating">{copy.reviewRating} <span>↗</span></span>
            </div>
          </div>
        </section>

        <section className="visit section-pad" id="visit">
          <div className="visit__top reveal">
            <div>
              <div className="eyebrow"><span className="eyebrow__line" /> {copy.visitEyebrow}</div>
              <h2>{copy.visitTitleTop}<br />{copy.visitTitleBottom} <em>{copy.visitTitleEm}</em></h2>
            </div>
            <p>{copy.visitDescription}</p>
          </div>
          <div className="visit__details reveal">
            <div className="visit__map">
              <a href={mapLink} target="_blank" rel="noreferrer" aria-label={copy.mapAria}>
                <div className="map-art">
                  <span className="map-art__grid" />
                  <span className="map-art__route map-art__route--one" />
                  <span className="map-art__route map-art__route--two" />
                  <span className="map-art__water" />
                  <span className="map-art__pin"><span>DA</span></span>
                  <span className="map-art__label">{copy.mapStreet}</span>
                  <span className="map-art__map-cta">{copy.mapCta} <ArrowIcon diagonal /></span>
                </div>
              </a>
            </div>
            <div className="visit__info">
              <div className="visit__info-block">
                <span className="visit__label">{copy.addressLabel}</span>
                <p>{copy.addressStreet}<br />{copy.addressCity}</p>
                <a className="text-link text-link--gold" href={mapLink} target="_blank" rel="noreferrer">
                  {copy.getDirections} <ArrowIcon diagonal />
                </a>
              </div>
              <div className="visit__info-block">
                <span className="visit__label">{copy.phoneLabel}</span>
                <a className="visit__phone" dir="ltr" href="tel:+96893563911">+968 9356 3911</a>
                <span className="visit__subtext">{copy.phoneNote}</span>
              </div>
              <div className="visit__info-block visit__hours">
                <span className="visit__label">{copy.hoursLabel}</span>
                <div><span>{copy.weekdays}</span><span dir="ltr">{copy.regularHours}</span></div>
                <div><span>{copy.friday}</span><span dir="ltr">{copy.fridayHours}</span></div>
                <span className="visit__subtext">{copy.hoursNote}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__main">
          <div>
            <Mark light isArabic={isArabic} />
            <p>{copy.footerTaglineTop}<br />{copy.footerTaglineBottom}</p>
          </div>
          <div className="footer__right">
            <span>{copy.footerMotto}</span>
            <a href={mapLink} target="_blank" rel="noreferrer">{copy.footerCity} <ArrowIcon diagonal /></a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} DESIGN ARTS</span>
          <span>{copy.footerEnd} <i>✳</i></span>
          <a href={isArabic ? "/ar/#home" : "/#home"}>{copy.backToTop} ↑</a>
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
          <button className="lightbox__close" onClick={() => setSelectedItem(null)} aria-label={copy.closeImage}>×</button>
          <button
            className="lightbox__arrow lightbox__arrow--prev"
            onClick={(event) => { event.stopPropagation(); openNextItem(-1); }}
            aria-label={copy.previousImage}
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
            aria-label={copy.nextImage}
          >→</button>
        </div>
      )}
    </div>
  );
}

export default App;
