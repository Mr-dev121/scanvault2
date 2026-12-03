import { useMemo, useState } from "react";
import Button from "../components/Button.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import PageHero from "../components/PageHero.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import PhoneMockup from "../components/PhoneMockup.jsx";
import { features } from "../data/features.js";

const featureTags = ["All", ...new Set(features.map((feature) => feature.tag))];

const captureSteps = [
  {
    title: "Choose the destination folder",
    text: "The user opens an existing folder or creates a subfolder before capturing, so every file starts in the right place.",
  },
  {
    title: "Capture or select media",
    text: "Camera scanning, a gallery upload or a PDF selection all feed the same queue, with a preview before the file is saved.",
  },
  {
    title: "Confirm and upload",
    text: "The app shows a confirmation dialog and then reports how many files were pushed to the server.",
  },
  {
    title: "Review in the portal",
    text: "Managers and admins see the new documents in their scoped explorer, with counts by user, folder and company.",
  },
];

const capabilities = [
  { capability: "Capture documents with the camera", user: true, manager: false, admin: false },
  { capability: "Create and browse nested folders", user: true, manager: true, admin: true },
  { capability: "Create manager or user accounts", user: false, manager: "Own users", admin: true },
  { capability: "Download and review uploaded media", user: "Own files", manager: "Own team", admin: "Whole company" },
  { capability: "Allocate capacity limits", user: false, manager: false, admin: true },
  { capability: "Assign users to a company", user: false, manager: false, admin: true },
  { capability: "See another company's data", user: false, manager: false, admin: false },
];

function CapabilityCell({ value }) {
  if (value === true) {
    return (
      <span style={{ color: "var(--teal)", fontWeight: 600 }}>
        <i className="bi bi-check-circle-fill" aria-hidden="true" /> Yes
      </span>
    );
  }
  if (value === false) {
    return (
      <span style={{ color: "#a4b0c0" }}>
        <i className="bi bi-dash-circle" aria-hidden="true" /> No
      </span>
    );
  }
  return <span style={{ color: "var(--text)", fontWeight: 500 }}>{value}</span>;
}

export default function Features() {
  const [activeTag, setActiveTag] = useState("All");

  const filteredFeatures = useMemo(
    () =>
      activeTag === "All"
        ? features
        : features.filter((feature) => feature.tag === activeTag),
    [activeTag],
  );

  return (
    <>
      <PageHero
        eyebrow="Features overview"
        title="The capabilities that hold the document workflow together"
        text="ScanVault is not a single screen. It is a set of connected capabilities across a mobile app and two portal roles. This page groups all of them in one place."
        breadcrumb={[{ label: "Features" }]}
        note="Product capabilities explained from the live Laravel + Flutter build."
      />

      <section className="section">
        <div className="container-vault">
          <div className="feature-toolbar">
            <div className="filter-row" role="group" aria-label="Filter features by theme">
              {featureTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`filter-btn ${activeTag === tag ? "is-active" : ""}`}
                  aria-pressed={activeTag === tag}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                  <span className="filter-btn__count">
                    {tag === "All"
                      ? features.length
                      : features.filter((feature) => feature.tag === tag).length}
                  </span>
                </button>
              ))}
            </div>
            <p className="feature-toolbar__count" aria-live="polite">
              Showing <strong>{filteredFeatures.length}</strong> of {features.length} capabilities
            </p>
          </div>

          <div className="grid-3">
            {filteredFeatures.map((feature, index) => (
              <Reveal key={feature.id} delay={index * 55}>
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>

          <p className="text-muted-vault mt-32" style={{ fontSize: "0.76rem", marginBottom: 0 }}>
            <i className="bi bi-funnel" aria-hidden="true" /> Filtering runs in the browser and
            re-renders the grid immediately — no page reload, no server request.
          </p>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Inside the capture flow"
                title="A document's journey from camera to dashboard"
                text="Four steps, one direction. No file exists outside a folder, and no folder exists outside a company."
              />
              <div className="workflow">
                {captureSteps.map((step, index) => (
                  <div className="workflow-step" key={step.title}>
                    <span className="workflow-step__index">0{index + 1}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="right" delay={110} className="split-visual">
              <div className="mockup-frame" style={{ display: "flex", justifyContent: "center" }}>
                <PhoneMockup screen="scanner" />
              </div>
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", marginTop: "14px" }}>
                Concept preview of the document scanner screen
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Role capability matrix"
              title="Who can do what, without ambiguity"
              text="The matrix below reflects the intended permission model of the Laravel build. It is also the quickest way to explain the three modules in a presentation."
            />
          </Reveal>

          <Reveal>
            <div className="table-wrap">
              <table className="table-vault">
                <caption className="visually-hidden">
                  Capabilities by ScanVault role
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Capability</th>
                    <th scope="col">User</th>
                    <th scope="col">Manager</th>
                    <th scope="col">Admin</th>
                  </tr>
                </thead>
                <tbody>
                  {capabilities.map((row) => (
                    <tr key={row.capability}>
                      <th scope="row" style={{ textTransform: "none", fontSize: "0.86rem", letterSpacing: 0, background: "transparent", color: "var(--ink)" }}>
                        {row.capability}
                      </th>
                      <td>
                        <CapabilityCell value={row.user} />
                      </td>
                      <td>
                        <CapabilityCell value={row.manager} />
                      </td>
                      <td>
                        <CapabilityCell value={row.admin} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="demo-note mt-32">
            <i className="bi bi-info-circle" aria-hidden="true" />
            <p>
              <strong>Accuracy note:</strong> this website explains the ScanVault product. It does not
              perform live scanning, authentication or cloud storage. Screenshots in the gallery are
              real captures from the app and portal; interactive previews on this site use sample data
              and are labelled as concept previews.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Feature deep dives"
              title="Two surfaces with their own detail pages"
              text="The mobile app and the admin dashboard deserve a closer look than a card can give them."
              center
            />
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <div className="panel">
                <div className="feature-card__icon">
                  <i className="bi bi-phone" aria-hidden="true" />
                </div>
                <h3>Mobile application features</h3>
                <p>
                  Screen-by-screen walkthrough of the Flutter app: home, scanner, document preview,
                  folders, search and profile.
                </p>
                <Button to="/features/mobile-app" variant="outline" iconRight="bi-arrow-right">
                  Open mobile app page
                </Button>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="panel">
                <div className="feature-card__icon">
                  <i className="bi bi-speedometer2" aria-hidden="true" />
                </div>
                <h3>Admin dashboard features</h3>
                <p>
                  A guided tour of the portal dashboard, including the capacity guardrail that blocks
                  account creation once a limit is reached.
                </p>
                <Button to="/features/admin-dashboard" variant="outline" iconRight="bi-arrow-right">
                  Open dashboard page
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
              title="See the features working inside each module"
              text="The module pages connect every capability back to the role that owns it, with a preview of the interface and a clear workflow."
              actions={[
                { to: "/modules", label: "Explore modules", icon: "bi-layers" },
                { to: "/gallery", label: "Browse screenshots", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
