import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./Button.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const navLinks = [
  { to: "/", label: "Home" },
  {
    to: "/features",
    label: "Features",
    menuLabel: "Feature areas",
    menu: [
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
    menuFoot: { to: "/features", label: "View all features" },
  },
  {
    to: "/modules",
    label: "Modules",
    menuLabel: "Role workspaces",
    menu: [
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
    menuFoot: { to: "/modules", label: "View all modules" },
  },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

const mobileMenu = [
  {
    to: "/",
    icon: "bi-house-door",
    label: "Home",
    meta: "Product overview and workflow",
  },
  {
    to: "/features",
    icon: "bi-grid-1x2",
    label: "Features",
    meta: "Capabilities and deep dives",
  },
  {
    to: "/modules",
    icon: "bi-layers",
    label: "Modules",
    meta: "Three role workspaces",
  },
  {
    to: "/about",
    icon: "bi-info-circle",
    label: "About",
    meta: "Background and scope",
  },
  {
    to: "/gallery",
    icon: "bi-images",
    label: "Gallery",
    meta: "Real app screenshots",
  },
  {
    to: "/faq",
    icon: "bi-question-circle",
    label: "FAQ",
    meta: "Straight answers",
  },
  {
    to: "/contact",
    icon: "bi-envelope",
    label: "Contact",
    meta: "Send a message to the team",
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

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Open on hover, focus, or keyboard, and close as soon as the pointer leaves.
  const showDropdown = (label) => setOpenDropdown(label);
  const closeDropdown = () => setOpenDropdown(null);

  // Close the dropdown when clicking anywhere outside the nav item.
  useEffect(() => {
    if (!openDropdown) return undefined;

    const onPointerDown = (event) => {
      if (!event.target.closest(".nav-item--menu")) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openDropdown]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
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
              {navLinks.map((link) => {
                const dropdownOpen = openDropdown === link.label;

                return (
                  <li
                    key={link.to}
                    className={`nav-item ${link.menu ? "nav-item--menu" : ""} ${
                      dropdownOpen ? "is-open" : ""
                    }`}
                    onMouseEnter={() => link.menu && showDropdown(link.label)}
                    onMouseLeave={() => link.menu && closeDropdown()}
                    onFocus={(event) => {
                      if (link.menu && event.target.matches(":focus-visible")) {
                        showDropdown(link.label);
                      }
                    }}
                    onBlur={(event) => {
                      if (link.menu && !event.currentTarget.contains(event.relatedTarget)) {
                        closeDropdown();
                      }
                    }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      className={isActive(link.to) ? "active" : ""}
                      aria-haspopup={link.menu ? "true" : undefined}
                      aria-expanded={link.menu ? dropdownOpen : undefined}
                      onClick={closeDropdown}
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
                                onClick={closeDropdown}
                              >
                                <span className="nav-menu__icon">
                                  <i className={`bi ${item.icon}`} aria-hidden="true" />
                                </span>
                                <span className="nav-menu__text">
                                  <strong>{item.label}</strong>
                                  <small>{item.text}</small>
                                </span>
                                <i
                                  className="bi bi-arrow-right nav-menu__arrow"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to={link.menuFoot.to}
                          className="nav-menu__foot"
                          onClick={closeDropdown}
                        >
                          {link.menuFoot.label}
                          <i className="bi bi-arrow-up-right" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <ThemeToggle />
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
            <p>Browse a section and open the page directly.</p>
          </div>

          <nav aria-label="Mobile">
            <ul className="mobile-nav__list">
              {mobileMenu.map((entry) => (
                <li key={entry.to} className="mobile-nav__item">
                  <Link
                    to={entry.to}
                    className={`mobile-nav__link ${isActive(entry.to) ? "active" : ""}`}
                    aria-current={isActive(entry.to) ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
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
              ))}
            </ul>
          </nav>

          <div className="mobile-nav__footer">
            <div className="mobile-nav__footer-text">
              <strong>Ready to explore ScanVault?</strong>
              <span>Open a role workspace or talk to the team.</span>
            </div>
            <Button to="/contact" icon="bi-arrow-up-right" onClick={() => setMenuOpen(false)}>
              Get started
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
