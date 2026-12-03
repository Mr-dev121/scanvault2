import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import ModuleCard from "../components/ModuleCard.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import StatCounter from "../components/StatCounter.jsx";
import PhoneMockup from "../components/PhoneMockup.jsx";
import DashboardMockup from "../components/DashboardMockup.jsx";
import { homepageFeatures } from "../data/features.js";
import { modules } from "../data/modules.js";
import PortalDemo from "../components/PortalDemo.jsx";

const flowSteps = [
  {
    title: "Company admin",
    text: "Configures the workspace, creates managers and assigns user capacities from the Filament portal.",
  },
  {
    title: "Manager tier",
    text: "Oversees assigned field staff, monitors uploads and reviews documents inside their own scope.",
  },
  {
    title: "Mobile user",
    text: "Captures documents into nested folders and uploads media from the Flutter application.",
  },
  {
    title: "Secure cloud",
    text: "Isolates each company's storage and audit data so no tenant can read another tenant's files.",
  },
];

const stack = [
  { icon: "bi-phone", title: "Flutter mobile app", text: "One codebase for Android and iOS capture." },
  { icon: "bi-window-stack", title: "Laravel Filament", text: "Role-based admin and manager portal." },
  { icon: "bi-database", title: "MySQL", text: "Relational records for users, folders and files." },
  { icon: "bi-braces", title: "Laravel REST API", text: "PHP API consumed by the mobile application." },
  { icon: "bi-key", title: "Laravel Sanctum", text: "Token authentication for stateless app requests." },
  { icon: "bi-cloud", title: "Storage drivers", text: "Cloud-optimised file storage for uploaded media." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container-vault hero__inner">
          <div>
            <div className="hero__badge">
              <span className="live-dot" aria-hidden="true" />
              Smart document vault
              <b>ScanVault</b>
            </div>
            <h1>
              Scan, organise and control <span className="accent">every document</span> your team
              handles.
            </h1>
            <p className="hero__lead">
              ScanVault pairs a Flutter mobile scanner with a Laravel Filament web portal, so field
              teams can capture documents into structured folders while managers and admins keep
              role-based control of everything uploaded.
            </p>
            <div className="btn-row">
              <Button to="/features" icon="bi-compass">
                Explore ScanVault
              </Button>
              <Button to="/gallery" variant="ghost" icon="bi-images">
                See interface previews
              </Button>
            </div>
            <div className="hero__trust">
              <span>
                <i className="bi bi-check-circle" aria-hidden="true" /> Three role-based modules
              </span>
              <span>
                <i className="bi bi-check-circle" aria-hidden="true" /> Real portal screenshots
              </span>
              <span>
                <i className="bi bi-check-circle" aria-hidden="true" /> Beginner-friendly code
              </span>
            </div>
          </div>

          <div className="hero-visual hero__visual">
            <div className="hero-visual__phone">
              <PhoneMockup screen="home" floating />
            </div>
            <div className="hero-visual__dash">
              <DashboardMockup variant="admin" />
            </div>

            <div className="hero-visual__card hero-visual__card--one">
              <i className="bi bi-shield-check" aria-hidden="true" />
              <div>
                <strong>3-tier access</strong>
                <span>Admin · Manager · User</span>
              </div>
            </div>
            <div className="hero-visual__card hero-visual__card--two">
              <i className="bi bi-cloud-arrow-up" aria-hidden="true" />
              <div>
                <strong>Upload synced</strong>
                <span>4 media files · folder “badal”</span>
              </div>
            </div>
            <div className="hero-visual__card hero-visual__card--three">
              <i className="bi bi-folder2-open" aria-hidden="true" />
              <div>
                <strong>Nested folders</strong>
                <span>Company → manager → user</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container-vault">
          <Reveal className="stat-band">
            <StatCounter value={380} suffix="K+" label="Operational images managed" />
            <StatCounter value={99.9} decimals={1} suffix="%" label="Guaranteed system uptime" />
            <StatCounter value={3} suffix=" tier" label="Granular user access layout" />
            <StatCounter value={100} suffix="%" label="Multi-tenant isolation" />
          </Reveal>
          <p className="text-muted-vault mt-32" style={{ fontSize: "0.78rem", marginBottom: 0 }}>
            Platform figures are taken from the ScanVault product brief. The showcase website itself
            does not process live documents.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="What is ScanVault"
                title="A document vault built around capture, structure and control."
                text="ScanVault is a hybrid solution: a mobile app for selecting, storing and uploading documents in a folder hierarchy, and a web dashboard that gives each role centralised control over what has been uploaded."
              />
              <p>
                The system began as an operational problem — paper documents, site photos and signed
                forms scattered across personal phones. ScanVault answers it with one shared vault,
                nested folders for every team, and permission boundaries that are enforced at the data
                layer rather than hidden in the interface.
              </p>
              <ul className="check-list">
                <li>Mobile-first capture with camera scanning and folder-wise uploads.</li>
                <li>Manager and admin portals powered by Laravel Filament.</li>
                <li>Company-level isolation with granular role-based access control.</li>
              </ul>
              <Button to="/about" variant="outline" iconRight="bi-arrow-right" className="mt-32">
                Read the project story
              </Button>
            </Reveal>

            <Reveal variant="right" delay={120}>
              <div className="mockup-frame">
                <div className="mockup-frame__label">
                  <span className="live-dot" aria-hidden="true" /> Concept preview · admin portal
                </div>
                <DashboardMockup variant="admin" size="lg" />
              </div>
              <p className="text-muted-vault" style={{ fontSize: "0.76rem", margin: "12px 0 0" }}>
                Illustrative HTML/CSS preview with sample data. Real portal screenshots are in the{" "}
                <Link to="/gallery">gallery</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Core capabilities"
              title="Everything a document workflow needs, in one place"
              text="Six of the capabilities that make up the ScanVault feature set — from capture to governance."
              center
            />
          </Reveal>

          <div className="grid-3">
            {homepageFeatures.map((feature, index) => (
              <Reveal key={feature.id} delay={index * 70}>
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/features" variant="outline" iconRight="bi-arrow-right">
              View all features
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Three role workspaces"
              title="One vault, three very different views"
              text="Each module has its own pages, navigation and permissions. Open a module to see exactly what that role can do."
              center
            />
          </Reveal>

          <div className="grid-3">
            {modules.map((module, index) => (
              <Reveal key={module.slug} delay={index * 90}>
                <ModuleCard module={module} />
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/modules" variant="outline" iconRight="bi-arrow-right">
              Compare all modules
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split split--wide-right">
            <Reveal>
              <SectionTitle
                eyebrow="Operation flow"
                title="How the modules synchronise"
                text="A single path connects the admin dashboard, the manager portal, the mobile app and the secure store."
              />
              <p>
                Every account inherits a scope from the role above it. An admin creates managers,
                a manager creates field users, and every upload lands inside a folder that already
                belongs to a company. Nothing is shared by accident.
              </p>
              <Button to="/modules/admin" variant="ghost" iconRight="bi-arrow-right" className="mt-32">
                See the admin controls
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="workflow">
                {flowSteps.map((step, index) => (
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
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal variant="left" className="split-visual">
              <PhoneMockup screen="folders" className="mx-auto" />
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", marginTop: "16px" }}>
                Concept preview of the folder navigator
              </p>
            </Reveal>

            <Reveal delay={100}>
              <SectionTitle
                eyebrow="Mobile application"
                title="The scanner your field team already knows how to use"
                text="Open the app, pick a folder, capture or upload, confirm the sync. The Flutter application keeps the flow short enough to use on site."
              />
              <div className="grid-2" style={{ gap: "18px" }}>
                <div className="panel panel--flat">
                  <i className="bi bi-camera" aria-hidden="true" style={{ color: "var(--teal)" }} />
                  <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>Capture</h3>
                  <p className="mb-0" style={{ fontSize: "0.86rem" }}>
                    Camera scanning into a preset folder.
                  </p>
                </div>
                <div className="panel panel--flat">
                  <i className="bi bi-folder-symlink" aria-hidden="true" style={{ color: "var(--teal)" }} />
                  <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>Organise</h3>
                  <p className="mb-0" style={{ fontSize: "0.86rem" }}>
                    Nested folders with per-folder counts.
                  </p>
                </div>
                <div className="panel panel--flat">
                  <i className="bi bi-search" aria-hidden="true" style={{ color: "var(--teal)" }} />
                  <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>Find</h3>
                  <p className="mb-0" style={{ fontSize: "0.86rem" }}>
                    Search folders and documents instantly.
                  </p>
                </div>
                <div className="panel panel--flat">
                  <i className="bi bi-cloud-check" aria-hidden="true" style={{ color: "var(--teal)" }} />
                  <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>Sync</h3>
                  <p className="mb-0" style={{ fontSize: "0.86rem" }}>
                    Confirmed uploads to the central vault.
                  </p>
                </div>
              </div>
              <Button to="/features/mobile-app" iconRight="bi-arrow-right" className="mt-32">
                Explore the mobile app
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Technology"
              title="A deliberately boring stack, chosen for reliability"
              text="The live ScanVault platform uses proven Laravel and Flutter tooling. This showcase website is a separate static React build."
              center
            />
          </Reveal>

          <div className="tech-grid">
            {stack.map((item, index) => (
              <Reveal key={item.title} className="tech-item" delay={index * 60}>
                <i className={`bi ${item.icon}`} aria-hidden="true" />
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="center mt-44">
            <Button to="/about#technology" variant="ghost" iconRight="bi-arrow-right">
              Why each technology was chosen
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Live portal demo"
              title="Try the ScanVault workspace for yourself"
              text="Switch roles, adjust a manager's capacity and watch the dashboard react. This is a front-end demo built from the same rules as the real Filament portal."
              center
            />
          </Reveal>
          <PortalDemo />
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <CTA
              eyebrow="Start exploring"
              title="Walk through the whole ScanVault ecosystem"
              text="Every route below is a complete page — not a placeholder. Review the features, open each role module, then check the gallery for real screenshots."
              actions={[
                { to: "/modules", label: "View modules", icon: "bi-layers" },
                { to: "/contact", label: "Contact our team", variant: "ghost", icon: "bi-chat-dots" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
