import { useEffect, useMemo, useRef, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Reveal from "../components/Reveal.jsx";
import CTA from "../components/CTA.jsx";
import Button from "../components/Button.jsx";
import { galleryCategories, galleryItems } from "../data/gallery.js";

export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);
  const closeRef = useRef(null);

  const filtered = useMemo(
    () =>
      category === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === category),
    [category],
  );

  const activeItem = activeIndex === null ? null : filtered[activeIndex];

  useEffect(() => {
    setActiveIndex(null);
  }, [category]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % filtered.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) => (current - 1 + filtered.length) % filtered.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, filtered.length]);

  const counts = (name) =>
    name === "All" ? galleryItems.length : galleryItems.filter((item) => item.category === name).length;

  return (
    <>
      <PageHero
        eyebrow="Interface gallery"
        title="Real screenshots, clearly separated from concept previews"
        text="Captures from the Flutter app and the Laravel Filament portal, plus illustrative previews for the surfaces that were not available to capture."
        breadcrumb={[{ label: "Gallery" }]}
        note={`${galleryItems.length} items · click any card to open the lightbox`}
      />

      <section className="section">
        <div className="container-vault">
          <div className="filter-row" role="group" aria-label="Filter gallery by module">
            {galleryCategories.map((name) => (
              <button
                key={name}
                type="button"
                className={`filter-btn ${category === name ? "is-active" : ""}`}
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
                <span className="filter-btn__count">{counts(name)}</span>
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filtered.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 60}>
                <button
                  type="button"
                  className="gallery-card"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open ${item.title} in the lightbox`}
                >
                  <span
                    className={`gallery-card__media ${
                      item.category === "Mobile App" ? "gallery-card__media--contain" : ""
                    }`}
                  >
                    <img src={item.src} alt={item.caption} />
                    <span className="gallery-card__zoom" aria-hidden="true">
                      <i className="bi bi-arrows-fullscreen" />
                    </span>
                  </span>
                  <span className="gallery-card__body">
                    <span className="gallery-card__title">{item.title}</span>
                    <span className="gallery-card__cat">{item.category}</span>
                    <span className="gallery-card__tags">
                      <span
                        className={`badge-soft ${
                          item.type === "Screenshot" ? "badge-soft--real" : "badge-soft--concept"
                        }`}
                      >
                        <i
                          className={`bi ${item.type === "Screenshot" ? "bi-camera" : "bi-pen"}`}
                          aria-hidden="true"
                        />
                        {item.type}
                      </span>
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="legend-row">
            <span className="badge-soft badge-soft--real">
              <i className="bi bi-camera" aria-hidden="true" /> Screenshot
            </span>
            <p>Captured from the actual ScanVault mobile app or Laravel Filament portal.</p>
            <span className="badge-soft badge-soft--concept">
              <i className="bi bi-pen" aria-hidden="true" /> Concept preview
            </span>
            <p>Illustrative HTML/CSS or SVG mockup created for this website.</p>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Why the distinction matters"
                title="We do not pass mockups off as product screenshots"
                text="A portfolio gallery should show what exists. Where a capture was unavailable, this project drew an honest preview instead of inventing evidence."
              />
              <p>
                The mobile application captures include real device status bars, the company selector and
                the actual upload dialog. The portal captures include the Filament sidebar, validation
                messages and the “limit reached” state.
              </p>
              <p>
                The two SVG previews — the user dashboard and the manager team overview — are labelled as
                concept previews everywhere they appear, including the module pages.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="panel">
                <h3 style={{ fontSize: "1.05rem" }}>What is shown here</h3>
                <div className="stat-band" style={{ marginBottom: "20px" }}>
                  <div className="stat-band__item">
                    <div className="stat-band__value">13</div>
                    <div className="stat-band__label">Real screenshots</div>
                  </div>
                  <div className="stat-band__item">
                    <div className="stat-band__value">2</div>
                    <div className="stat-band__label">Concept previews</div>
                  </div>
                </div>
                <ul className="check-list">
                  <li>Mobile app screens: real captures from the Flutter build.</li>
                  <li>Portal screens: real captures from techstrota.cloud.</li>
                  <li>User and manager dashboard layouts: illustrative SVG previews.</li>
                </ul>
                <Button to="/modules/admin" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                  Read about the admin module
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="See the screens inside their modules"
              text="The gallery shows what the system looks like. The module pages explain what each screen actually controls."
              actions={[
                { to: "/modules", label: "Explore modules", icon: "bi-layers" },
                { to: "/features/mobile-app", label: "Mobile app details", variant: "ghost", icon: "bi-phone" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} preview`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="lightbox__top">
            <div>
              <h3>{activeItem.title}</h3>
              <p>
                {activeItem.category} · {activeItem.type} · {activeItem.credit}
              </p>
            </div>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setActiveIndex(null)}
              aria-label="Close preview"
              ref={closeRef}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox__stage">
            <button
              type="button"
              className="lightbox__nav"
              onClick={() => setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)}
              aria-label="Previous image"
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>

            <figure className="lightbox__figure">
              <img src={activeItem.src} alt={activeItem.caption} />
            </figure>

            <button
              type="button"
              className="lightbox__nav"
              onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
              aria-label="Next image"
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
          </div>

          <div className="lightbox__foot">
            <p style={{ margin: "0 0 4px" }}>{activeItem.caption}</p>
            {activeIndex + 1} / {filtered.length} · Use arrow keys to navigate, Esc to close
          </div>
        </div>
      )}
    </>
  );
}
