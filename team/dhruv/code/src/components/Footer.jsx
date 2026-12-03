import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const platformLinks = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/modules", label: "Modules" },
  { to: "/gallery", label: "Gallery" },
];

const moduleLinks = [
  { to: "/modules/user", label: "User Module" },
  { to: "/modules/manager", label: "Manager Module" },
  { to: "/modules/admin", label: "Admin Module" },
  { to: "/features/admin-dashboard", label: "Admin Dashboard" },
];

const projectLinks = [
  { to: "/about", label: "About the project" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact the team" },
  { to: "/features/mobile-app", label: "Mobile application" },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <div className="container-vault">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="brand" aria-label="ScanVault home">
                <span className="brand__mark">
                  <i className="bi bi-archive" aria-hidden="true" style={{ color: "#67e8f9", fontSize: "1.1rem" }} />
                </span>
                <span className="brand__text">
                  <span className="brand__name">ScanVault</span>
                  <span className="brand__tag">By Techstrota</span>
                </span>
              </Link>
              <p>
                A document scanning and management ecosystem: a Flutter mobile capture app plus
                role-based User, Manager and Admin workspaces built on Laravel Filament.
              </p>
              <div className="chip-row" style={{ marginBottom: "20px" }}>
                <span className="chip">
                  <i className="bi bi-phone" aria-hidden="true" /> Flutter app
                </span>
                <span className="chip">
                  <i className="bi bi-columns-gap" aria-hidden="true" /> Filament portal
                </span>
              </div>
            </div>

            <div className="footer-col">
              <h4>Platform</h4>
              <ul>
                {platformLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Modules</h4>
              <ul>
                {moduleLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Project</h4>
              <ul>
                {projectLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} ScanVault by Techstrota. All rights reserved.</p>
            <div className="footer-bottom__links">
              <a href="https://techstrota.cloud" target="_blank" rel="noopener noreferrer">
                Production portal <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
              </a>
              <Link to="/contact">Project enquiry</Link>
              <span>Demo website — not a live commercial service</span>
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="bi bi-arrow-up" aria-hidden="true" />
      </button>
    </>
  );
}
