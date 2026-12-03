import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./Button.jsx";

const navLinks = [
  { to: "/", label: "Home" },
  {
    to: "/features",
    label: "Features",
    menuLabel: "Feature areas",
    menu: [
      {
        to: "/features",
        icon: "bi-grid-1x2",
        label: "Features overview",
        text: "Every capability in one view",
      },
      {
        to: "/features/mobile-app",
        icon: "bi-phone",
        label: "Mobile application",
        text: "Capture, folders, search and upload",
      },
      {
        to: "/features/admin-dashboard",
        icon: "bi-speedometer2",
        label: "Admin dashboard",
        text: "Metrics, guardrails and controls",
      },
    ],
    menuFoot: { to: "/features", label: "Compare all capabilities" },
  },
  {
    to: "/modules",
    label: "Modules",
    menuLabel: "Role workspaces",
    menu: [
      {
        to: "/modules",
        icon: "bi-layers",
        label: "Module overview",
        text: "Compare the three role workspaces",
      },
      {
        to: "/modules/user",
        icon: "bi-person-badge",
        label: "User module",
        text: "Tier 03 · mobile capture workspace",
      },
      {
        to: "/modules/manager",
        icon: "bi-people",
        label: "Manager module",
        text: "Tier 02 · team documents and quotas",
      },
      {
        to: "/modules/admin",
        icon: "bi-buildings",
        label: "Admin module",
        text: "Tier 01 · company control centre",
      },
    ],
    menuFoot: { to: "/modules", label: "See how the roles connect" },
  },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

const mobileMenu = [
  {
    type: "link",
    to: "/",
    icon: "bi-house-door",
    label: "Home",
    meta: "Product overview and live demo",
  },
  {
    type: "group",
    key: "features",
    icon: "bi-grid-1x2",
    label: "Features",
    meta: "Capabilities and deep dives",
    items: [
      {
        to: "/features",
        icon: "bi-grid-1x2",
        label: "Features overview",
        meta: "All nine capabilities",
      },
      {
        to: "/features/mobile-app",
        icon: "bi-phone",
        label: "Mobile application",
        meta: "Capture, folders and uploads",
      },
      {
        to: "/features/admin-dashboard",
        icon: "bi-speedometer2",
        label: "Admin dashboard",
        meta: "Metrics and capacity guardrails",
      },
    ],
  },
  {
    type: "group",
    key: "modules",
    icon: "bi-layers",
    label: "Modules",
    meta: "Three role workspaces",
    items: [
      { to: "/modules", icon: "bi-layers", label: "Module overview", meta: "Compare the roles" },
      { to: "/modules/user", icon: "bi-person-badge", label: "User module", meta: "Tier 03" },
      { to: "/modules/manager", icon: "bi-people", label: "Manager module", meta: "Tier 02" },
      { to: "/modules/admin", icon: "bi-buildings", label: "Admin module", meta: "Tier 01" },
    ],
  },
  {
    type: "link",
    to: "/gallery",
    icon: "bi-images",
    label: "Gallery",
    meta: "Screenshots and previews",
  },
  {
    type: "group",
    key: "project",
    icon: "bi-compass",
    label: "Project",
    meta: "Background, answers and contact",
    items: [
      { to: "/about", icon: "bi-info-circle", label: "About", meta: "Background and scope" },
      { to: "/faq", icon: "bi-question-circle", label: "FAQ", meta: "Straight answers" },
      { to: "/contact", icon: "bi-envelope", label: "Contact", meta: "Send a demo message" },
    ],
  },
];

const matchesPath = (pathname, to) =>
  to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.2 8.4V6.2A2 2 0 0 1 6.2 4.2h2.2M15.6 4.2h2.2a2 2 0 0 1 2 2v2.2M19.8 15.6v2.2a2 2 0 0 1-2 2h-2.2M8.4 19.8H6.2a2 2 0 0 1-2-2v-2.2"
        stroke="#f5b02e"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="4.1" stroke="#fcd34d" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.3" fill="#f5b02e" />
    </svg>
  );
}

export default function Header({ onOpenPalette = () => {} }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const current = mobileMenu.find(
      (entry) => entry.type === "group" && entry.items.some((item) => matchesPath(pathname, item.to)),
    );

    setExpandedGroup(current ? current.key : null);
  }, [menuOpen, pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (to) => matchesPath(pathname, to);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-vault header-inner">
          <Link to="/" className="brand" aria-label="ScanVault home">
            <span className="brand__mark">
              <BrandMark />
            </span>
            <span className="brand__text">
              <span className="brand__name">ScanVault</span>
              <span className="brand__tag">Smart document vault</span>
            </span>
          </Link>

          <nav aria-label="Primary">
            <ul className="nav-vault">
              {navLinks.map((link) => (
                <li key={link.to} className={link.menu ? "nav-item nav-item--menu" : "nav-item"}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={isActive(link.to) ? "active" : ""}
                  >
                    {link.label}
                    {link.menu && (
                      <i className="bi bi-chevron-down nav-chevron" aria-hidden="true" />
                    )}
                  </NavLink>

                  {link.menu && (
                    <div className="nav-menu">
                      <span className="nav-menu__label">{link.menuLabel}</span>
                      <ul className="nav-menu__list">
                        {link.menu.map((item) => (
                          <li key={item.to}>
                            <Link
                              to={item.to}
                              className={`nav-menu__link ${
                                pathname === item.to ? "is-current" : ""
                              }`}
                            >
                              <span className="nav-menu__icon">
                                <i className={`bi ${item.icon}`} aria-hidden="true" />
                              </span>
                              <span className="nav-menu__text">
                                <strong>{item.label}</strong>
                                <small>{item.text}</small>
                              </span>
                              <i className="bi bi-arrow-right nav-menu__arrow" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link to={link.menuFoot.to} className="nav-menu__foot">
                        {link.menuFoot.label}
                        <i className="bi bi-arrow-up-right" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="header-search"
              onClick={onOpenPalette}
              aria-label="Search the site (Ctrl K)"
            >
              <i className="bi bi-search" aria-hidden="true" />
              <span className="header-search__label">Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <Button to="/contact" size="sm" icon="bi-arrow-up-right" className="header-cta">
              Get started
            </Button>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-nav__inner">
          <div className="mobile-nav__intro">
            <span className="mobile-nav__kicker">
              <span className="live-dot" aria-hidden="true" /> ScanVault menu
            </span>
            <h2>Pick a workspace or a feature</h2>
            <p>Browse a section, then open its submenu.</p>
          </div>

          <button
            type="button"
            className="mobile-nav__search"
            onClick={() => {
              setMenuOpen(false);
              onOpenPalette();
            }}
          >
            <i className="bi bi-search" aria-hidden="true" />
            <span>Search pages and features</span>
            <kbd>Ctrl K</kbd>
          </button>

          <nav aria-label="Mobile">
            <ul className="mobile-nav__list">
              {mobileMenu.map((entry) => {
                if (entry.type === "link") {
                  return (
                    <li key={entry.to} className="mobile-nav__item">
                      <Link
                        to={entry.to}
                        className={`mobile-nav__link ${isActive(entry.to) ? "active" : ""}`}
                        aria-current={isActive(entry.to) ? "page" : undefined}
                      >
                        <span className="mobile-nav__icon">
                          <i className={`bi ${entry.icon}`} aria-hidden="true" />
                        </span>
                        <span className="mobile-nav__text">
                          <strong>{entry.label}</strong>
                          <small>{entry.meta}</small>
                        </span>
                        <i className="bi bi-chevron-right mobile-nav__chevron" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                }

                const isOpen = expandedGroup === entry.key;
                const groupActive = entry.items.some((item) => isActive(item.to));

                return (
                  <li key={entry.key} className="mobile-nav__item">
                    <button
                      type="button"
                      className={`mobile-nav__link mobile-nav__link--parent ${
                        groupActive ? "active" : ""
                      } ${isOpen ? "is-open" : ""}`}
                      aria-expanded={isOpen}
                      aria-controls={`mobile-submenu-${entry.key}`}
                      onClick={() => setExpandedGroup(isOpen ? null : entry.key)}
                    >
                      <span className="mobile-nav__icon">
                        <i className={`bi ${entry.icon}`} aria-hidden="true" />
                      </span>
                      <span className="mobile-nav__text">
                        <strong>{entry.label}</strong>
                        <small>{entry.meta}</small>
                      </span>
                      <span className="mobile-nav__count">{entry.items.length}</span>
                      <i className="bi bi-chevron-down mobile-nav__chevron" aria-hidden="true" />
                    </button>

                    <div
                      id={`mobile-submenu-${entry.key}`}
                      className={`mobile-nav__sub ${isOpen ? "is-open" : ""}`}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="mobile-nav__sub-inner">
                        <ul className="mobile-nav__sub-list">
                          {entry.items.map((item) => {
                            const current = pathname === item.to;
                            return (
                              <li key={item.to}>
                                <Link
                                  to={item.to}
                                  className={`mobile-nav__sub-link ${current ? "active" : ""}`}
                                  aria-current={current ? "page" : undefined}
                                >
                                  <span className="mobile-nav__sub-icon">
                                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                                  </span>
                                  <span className="mobile-nav__sub-text">
                                    <strong>{item.label}</strong>
                                    <small>{item.meta}</small>
                                  </span>
                                  <i
                                    className="bi bi-arrow-right mobile-nav__sub-arrow"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-nav__footer">
            <div className="mobile-nav__footer-text">
              <strong>Ready to see the portal?</strong>
              <span>Start with the live role demo, then explore each module.</span>
            </div>
            <Button to="/contact" icon="bi-arrow-up-right">
              Get started
            </Button>
            <a
              className="mobile-nav__portal"
              href="https://techstrota.cloud"
              target="_blank"
              rel="noopener noreferrer"
            >
              Production portal
              <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
