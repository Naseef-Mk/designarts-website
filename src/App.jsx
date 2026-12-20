import React, { useEffect, useRef, useState } from "react";
import portfolio from "./data/portfolio.json";

const mapLink =
  "https://www.google.com/maps/place/DESIGN+ARTS/@17.0178405,54.1067859,17z/data=!4m6!3m5!1s0x3dd3dfe9dd898d31:0xb2395d56cbd8e3a9!8m2!3d17.0178405!4d54.1067859!16s%2Fg%2F11f3vgd2m7";
const shopPhoto =
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4FzE76xcfiX4IXJmreIsc-jPYz3NxE1varPRBox8ws7PgeCCLdlpJgEWOjISo3QG7w_ejc5omZoSAJW2fqCBy2RhQiFfOB9B4i_R3jkbutKs7UX1SGOqMv3SzjAjS_Ehvl8p_f=w1200-h1600-k-no";
const modelPhoto =
  "https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7htNxKxut2P1e-Zne6kHpWDFSFgYV3UnkZUqVgoSHgcBB1ITS6vTZLAio7EPr8HzD_vZYhlSeMCqtlZmxDqBAK1XI1zxFtPFMvOXiP7fA9ezKYEeaFTyVIE_5bxSKUfji-6W5q=w1200-h900-k-no";
const GALLERY_PAGE_SIZE = 9;

const copyByLocale = {
  en: {
    pageTitle: "Art Shop in Salalah, Oman | DESIGN ARTS",
    homeLabel: "DESIGN ARTS home",
    navigationLabel: "Main navigation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    collectionNav: "The collection",
    servicesNav: "What we do",
    storyNav: "Our story",
    visitNav: "Find us",
    contactNav: "Get in touch",
    language: "العربية",
    heroEyebrow: "ART & CALLIGRAPHY SHOP · SALALAH",
    heroTitleTop: "Art & calligraphy",
    heroTitleBottom: "in Salalah.",
    heroDescription:
      "Visit DESIGN ARTS on Al Qawf Street in Salalah, Oman. Explore Arabic calligraphy, portrait drawings, canvas and framed art, murals, and creative school projects.",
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
    collectionIntro: "Explore original pencil and color drawings, canvas paintings, Arabic calligraphy, framed art, murals, and three-dimensional models from our Salalah collection.",
    filterLabel: "Filter the collection",
    filterAll: "All pieces",
    galleryCategories: {
      pencil: "Pencil portraits",
      color: "Color drawings",
      canvas: "Canvas paintings",
      calligraphy: "Arabic calligraphy",
      models: "Mujassam & models",
      school: "School projects",
      framed: "Framed art",
      murals: "Murals & wall art",
      objects: "Art & objects",
    },
    artworkLabel: "Artwork",
    viewPiece: "View piece",
    showMore: "Show more works",
    galleryNote: "A selection of original artwork from the DESIGN ARTS archive. Call or visit us to discover the current collection.",
    servicesEyebrow: "ART SERVICES IN SALALAH",
    servicesTitleTop: "Art, made personal.",
    servicesTitleBottom: "From paper to walls.",
    servicesIntro: "Browse original artwork at our Salalah shop, or contact DESIGN ARTS about calligraphy, portraits, murals, framed pieces, and school projects.",
    services: [
      {
        title: "Art and calligraphy shop",
        description: "Visit us on Al Qawf Street to browse original artwork and Arabic calligraphy. Call to ask what is currently available.",
      },
      {
        title: "Arabic calligraphy and lettering",
        description: "Explore Arabic calligraphy and custom lettering. Contact the shop to discuss your idea and current availability.",
      },
      {
        title: "Portrait drawings",
        description: "Browse pencil and color portraits, and ask DESIGN ARTS about commissioning a portrait in Salalah.",
      },
      {
        title: "Canvas and framed art",
        description: "Discover canvas paintings and framed artwork in the collection. Visit or call to ask about available pieces.",
      },
      {
        title: "Murals and wall painting",
        description: "See examples of hand-painted wall art and murals. Contact us in Salalah to discuss a wall project.",
      },
      {
        title: "School projects and 3D models",
        description: "Explore creative school projects and three-dimensional models from the portfolio. Call to discuss a project.",
      },
    ],
    serviceEnquire: "Ask about a project",
    faqEyebrow: "GOOD TO KNOW",
    faqTitle: "A few quick answers.",
    faqs: [
      {
        question: "What can I find at DESIGN ARTS?",
        answer: "DESIGN ARTS is an art and calligraphy shop in Salalah offering original artwork, Arabic calligraphy, portrait commissions, canvas and framed art, murals, and school projects including 3D models.",
      },
      {
        question: "Where is the shop?",
        answer: "Find DESIGN ARTS on Al Qawf Street in Salalah, Oman. Open the location in Google Maps for directions.",
      },
      {
        question: "Can I ask about a custom artwork or project?",
        answer: "Yes. Call +968 9356 3911 to discuss Arabic calligraphy, a portrait, a mural, or a school project and check availability.",
      },
      {
        question: "When is DESIGN ARTS open?",
        answer: "The listed hours are Saturday to Thursday, 9 am to 10 pm, and Friday, 3 pm to 10 pm. Please check Google Maps or call before travelling in case hours change.",
      },
    ],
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
    pageTitle: "متجر فنون وخط عربي في صلالة، عُمان | DESIGN ARTS",
    homeLabel: "الصفحة الرئيسية — DESIGN ARTS",
    navigationLabel: "التنقل الرئيسي",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    collectionNav: "المجموعة",
    servicesNav: "خدماتنا",
    storyNav: "قصتنا",
    visitNav: "موقعنا",
    contactNav: "تواصل معنا",
    language: "English",
    heroEyebrow: "متجر فنون وخط عربي · صلالة",
    heroTitleTop: "فنٌّ وخطٌّ عربي",
    heroTitleBottom: "في صلالة.",
    heroDescription:
      "زوروا DESIGN ARTS في شارع القوف بصلالة، عُمان. اكتشفوا الخط العربي ورسومات البورتريه واللوحات القماشية والمؤطّرة والجداريات والمشاريع المدرسية الإبداعية.",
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
    collectionIntro: "اكتشفوا رسومات بالقلم والألوان ولوحات قماشية وخطاً عربياً وأعمالاً مؤطّرة وجداريات ومجسّمات ضمن مجموعتنا في صلالة.",
    filterLabel: "تصفية المجموعة",
    filterAll: "كل الأعمال",
    galleryCategories: {
      pencil: "رسومات بورتريه بالقلم",
      color: "رسومات ملوّنة",
      canvas: "لوحات قماشية",
      calligraphy: "الخط العربي",
      models: "مجسّمات ونماذج",
      school: "مشاريع مدرسية",
      framed: "أعمال مؤطّرة",
      murals: "جداريات وفن الجدران",
      objects: "فن وأشياء",
    },
    artworkLabel: "عمل فني",
    viewPiece: "شاهدوا العمل",
    showMore: "عرض المزيد من الأعمال",
    galleryNote: "مجموعة مختارة من الأعمال الفنية الأصلية من أرشيف DESIGN ARTS. اتصلوا بنا أو زورونا للتعرّف على الأعمال المتاحة حالياً.",
    servicesEyebrow: "خدمات فنية في صلالة",
    servicesTitleTop: "فنٌّ يعبّر عنكم.",
    servicesTitleBottom: "من الورق إلى الجدران.",
    servicesIntro: "تصفّحوا أعمالنا الفنية في متجرنا بصلالة، أو تواصلوا مع DESIGN ARTS للاستفسار عن الخط العربي والبورتريه والجداريات والأعمال المؤطّرة والمشاريع المدرسية.",
    services: [
      {
        title: "متجر فنون وخط عربي",
        description: "زورونا في شارع القوف لتصفّح الأعمال الفنية الأصلية والخط العربي. اتصلوا بنا لمعرفة القطع المتاحة حالياً.",
      },
      {
        title: "الخط العربي والكتابة حسب الطلب",
        description: "اكتشفوا أعمال الخط العربي والكتابة حسب الطلب. تواصلوا معنا لمناقشة فكرتكم ومعرفة إمكانية تنفيذها.",
      },
      {
        title: "رسومات البورتريه",
        description: "تصفّحوا رسومات البورتريه بالقلم والألوان، واستفسروا عن إمكانية طلب رسم خاص في صلالة.",
      },
      {
        title: "لوحات قماشية وأعمال مؤطّرة",
        description: "اكتشفوا اللوحات القماشية والأعمال الفنية المؤطّرة. زورونا أو اتصلوا بنا للاستفسار عن المتاح.",
      },
      {
        title: "جداريات ورسم على الجدران",
        description: "شاهدوا نماذج من فن الجدران والجداريات اليدوية. تواصلوا معنا لمناقشة مشروعكم في صلالة.",
      },
      {
        title: "مشاريع مدرسية ومجسّمات",
        description: "اكتشفوا المشاريع المدرسية الإبداعية والمجسّمات ثلاثية الأبعاد في معرضنا. اتصلوا بنا لمناقشة المشروع.",
      },
    ],
    serviceEnquire: "استفسروا عن مشروع",
    faqEyebrow: "معلومات تهمّكم",
    faqTitle: "إجابات سريعة.",
    faqs: [
      {
        question: "ما الأعمال والخدمات التي يقدمها DESIGN ARTS؟",
        answer: "DESIGN ARTS متجر فنون وخط عربي في صلالة، يضم أعمالاً فنية أصلية وخطاً عربياً ورسومات بورتريه حسب الطلب ولوحات قماشية ومؤطّرة وجداريات ومشاريع مدرسية تشمل المجسّمات.",
      },
      {
        question: "أين يقع المتجر؟",
        answer: "يقع DESIGN ARTS في شارع القوف بصلالة، سلطنة عُمان. افتحوا موقعنا على خرائط Google للحصول على الاتجاهات.",
      },
      {
        question: "هل يمكنني الاستفسار عن عمل فني أو مشروع خاص؟",
        answer: "نعم، اتصلوا على +968 9356 3911 للاستفسار عن الخط العربي أو رسم البورتريه أو الجدارية أو المشروع المدرسي ومعرفة إمكانية التنفيذ.",
      },
      {
        question: "ما أوقات عمل DESIGN ARTS؟",
        answer: "الأوقات المدرجة هي من السبت إلى الخميس، من 9 صباحاً حتى 10 مساءً، ويوم الجمعة من 3 حتى 10 مساءً. يرجى التحقق من خرائط Google أو الاتصال قبل الزيارة لاحتمال تغيّر الأوقات.",
      },
    ],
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
  const [visibleLimit, setVisibleLimit] = useState(GALLERY_PAGE_SIZE);
  const [selectedItem, setSelectedItem] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursor, setCursor] = useState({ x: -200, y: -200 });
  const heroImageRef = useRef(null);

  const localizedItems = portfolio.map((item) => ({
    ...item,
    category: copy.galleryCategories[item.category],
    title: `${copy.artworkLabel} ${item.id}`,
    alt: isArabic
      ? `${copy.galleryCategories[item.category]} من مجموعة DESIGN ARTS، العمل رقم ${item.id}.`
      : `${copy.galleryCategories[item.category]} from the DESIGN ARTS collection, artwork ${item.id}.`,
  }));
  const filters = [copy.filterAll, ...Object.values(copy.galleryCategories)];
  const filteredItems = activeFilter === copy.filterAll
    ? localizedItems
    : localizedItems.filter((item) => item.category === activeFilter);
  const visibleItems = filteredItems.slice(0, visibleLimit);
  const galleryGroups = Object.entries(copy.galleryCategories)
    .filter(([, category]) => activeFilter === copy.filterAll || category === activeFilter)
    .map(([categoryId, title]) => ({
      categoryId,
      title,
      items: visibleItems.filter((item) => item.category === title),
      totalCount: filteredItems.filter((item) => item.category === title).length,
    }))
    .filter((group) => group.items.length > 0);

  useEffect(() => {
    document.documentElement.lang = isArabic ? "ar-OM" : "en-OM";
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.title = copy.pageTitle;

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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [copy.pageTitle, isArabic]);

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

    document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
      revealObserver.observe(element);
    });

    return () => revealObserver.disconnect();
  }, [activeFilter, visibleLimit]);

  useEffect(() => {
    document.body.classList.toggle("modal-open", Boolean(selectedItem));
    return () => document.body.classList.remove("modal-open");
  }, [selectedItem]);

  const openNextItem = (direction) => {
    const currentIndex = filteredItems.findIndex((item) => item.id === selectedItem?.id);
    const nextIndex = (currentIndex + direction + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[nextIndex]);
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
        <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label={copy.navigationLabel}>
          <a href="#collection" onClick={() => setMenuOpen(false)}>{copy.collectionNav}</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>{copy.servicesNav}</a>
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
                onClick={() => {
                  if (activeFilter !== filter) {
                    setActiveFilter(filter);
                    setVisibleLimit(GALLERY_PAGE_SIZE);
                  }
                }}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
            <span className="filter-row__count">
              {visibleItems.length.toString().padStart(3, "0")} / {filteredItems.length.toString().padStart(3, "0")}
            </span>
          </div>

          {galleryGroups.map((group) => (
            <section className="gallery-group" key={group.categoryId} aria-label={group.title}>
              <div className="gallery-group__heading">
                <h3>{group.title}</h3>
                <span>{group.totalCount.toString().padStart(2, "0")}</span>
              </div>
              <div className="gallery-grid">
                {group.items.map((item, index) => (
                  <button
                    className="gallery-card reveal"
                    key={item.id}
                    style={{ "--reveal-delay": `${Math.min(index * 35, 210)}ms` }}
                    onClick={() => setSelectedItem(item)}
                    aria-label={`${copy.viewPiece}: ${item.title}`}
                  >
                    <span className="gallery-card__image-wrap">
                      <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                      <span className="gallery-card__overlay" />
                      <span className="gallery-card__view">{copy.viewPiece} <ArrowIcon diagonal /></span>
                    </span>
                    <span className="gallery-card__meta">
                      <span className="gallery-card__category">{item.category}</span>
                      <span className="gallery-card__title">{item.title}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
          ))}
          {visibleItems.length < filteredItems.length && (
            <div className="gallery-more reveal">
              <button
                className="gallery-more__button"
                onClick={() => setVisibleLimit((currentLimit) => (
                  Math.min(currentLimit + GALLERY_PAGE_SIZE, filteredItems.length)
                ))}
              >
                {copy.showMore}
                <span aria-hidden="true">+</span>
              </button>
            </div>
          )}
          <p className="gallery-note reveal">
            {copy.galleryNote}
          </p>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading reveal">
            <div>
              <div className="eyebrow"><span className="eyebrow__line" /> {copy.servicesEyebrow}</div>
              <h2>{copy.servicesTitleTop}<br /><em>{copy.servicesTitleBottom}</em></h2>
            </div>
            <p className="section-heading__aside">{copy.servicesIntro}</p>
          </div>
          <div className="services-grid">
            {copy.services.map((service, index) => (
              <article className="service-card reveal" key={service.title}>
                <span className="service-card__index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="text-link text-link--gold" href="tel:+96893563911">
                  {copy.serviceEnquire} <ArrowIcon diagonal />
                </a>
              </article>
            ))}
          </div>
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

        <section className="faq section-pad" aria-labelledby="faq-title">
          <div className="faq__heading reveal">
            <div className="eyebrow"><span className="eyebrow__line" /> {copy.faqEyebrow}</div>
            <h2 id="faq-title">{copy.faqTitle}</h2>
          </div>
          <div className="faq__list">
            {copy.faqs.map((faq) => (
              <details className="faq__item reveal" key={faq.question}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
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
