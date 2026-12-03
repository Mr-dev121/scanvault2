import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import PhoneMockup from "../components/PhoneMockup.jsx";

const screens = [
  {
    screen: "home",
    title: "Home / quick actions",
    text: "Greeting, a single scan shortcut, four primary actions and the folder list a user opens most often.",
  },
  {
    screen: "scanner",
    title: "Document scanner",
    text: "Camera viewport with an alignment frame, shutter control and a hint that the capture is a demonstration.",
  },
  {
    screen: "document",
    title: "Document preview",
    text: "Thumbnail, folder location, upload date, access scope and the download, share, move and delete actions.",
  },
  {
    screen: "folders",
    title: "Folder management",
    text: "Nested folders with subfolder, image, video and PDF counts — the exact structure the real app displays.",
  },
  {
    screen: "search",
    title: "Document search",
    text: "Search field, result count and document rows showing folder and date at a glance.",
  },
  {
    screen: "profile",
    title: "Profile & settings",
    text: "Company selector, auto-upload toggle, shared files, light mode and logout in one list.",
  },
];

const appFeatures = [
  {
    icon: "bi-camera",
    title: "Camera capture",
    text: "Snap a document directly into a preset folder, then review it before saving.",
  },
  {
    icon: "bi-folder-plus",
    title: "Subfolder creation",
    text: "Create a subfolder while capturing so new work never lands in the wrong place.",
  },
  {
    icon: "bi-images",
    title: "Gallery upload",
    text: "Select existing photos or PDFs and upload them in a batch instead of one at a time.",
  },
  {
    icon: "bi-cloud-arrow-up",
    title: "Auto upload",
    text: "A drawer toggle lets the app push finished captures automatically, with a confirmation step.",
  },
  {
    icon: "bi-search",
    title: "Folder search",
    text: "Search folders and documents from the app bar without walking the tree manually.",
  },
  {
    icon: "bi-shield-check",
    title: "Token login",
    text: "Credentials are exchanged for a token; no folder request succeeds without it.",
  },
];

const appWorkflow = [
  "Open the app and sign in with the account issued by a manager.",
  "Select the company workspace and choose a folder or create a subfolder.",
  "Capture with the camera, pick media from the device, or upload a PDF.",
  "Review the preview and confirm the upload when prompted.",
  "The manager and admin portals now show the document inside their scoped explorer.",
];

export default function MobileAppFeatures() {
  return (
    <>
      <PageHero
        eyebrow="Mobile application"
        title="The capture app that starts the whole workflow"
        text="Built with Flutter for Android and iOS, the ScanVault app is intentionally narrow: sign in, choose a folder, capture, confirm, upload."
        breadcrumb={[{ label: "Features", to: "/features" }, { label: "Mobile App" }]}
        note="Preview screens are illustrative UI mockups. Real app captures are in the gallery."
      />

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Overview"
                title="Designed for one hand and a stack of paper"
                text="The application assumes the user is standing on site, not sitting at a desk. Every primary action is reachable from the bottom tab bar."
              />
              <p>
                The home screen repeats the four things a field user actually does: open a folder,
                upload existing media, scan a new document, or create a subfolder. Nothing else
                competes for attention.
              </p>
              <ul className="check-list">
                <li>Account is created by a manager — there is no public sign-up inside the app.</li>
                <li>Every document inherits the company and folder scope of its owner.</li>
                <li>Uploads are confirmed before they leave the device.</li>
                <li>No administrative controls are exposed on the phone.</li>
              </ul>
              <div className="chip-row mt-32">
                <span className="chip chip--cyan">
                  <i className="bi bi-phone" aria-hidden="true" /> Flutter
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-android2" aria-hidden="true" /> Android
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-apple" aria-hidden="true" /> iOS
                </span>
                <span className="chip chip--cyan">
                  <i className="bi bi-key" aria-hidden="true" /> Sanctum token
                </span>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100} className="split-visual">
              <div style={{ display: "flex", justifyContent: "center" }}>
                <PhoneMockup screen="home" floating />
              </div>
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", marginTop: "16px" }}>
                Concept preview · app home screen
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Screen walkthrough"
              title="Six screens, six clear jobs"
              text="Each screen exists to complete one task. These previews are rebuilt in HTML/CSS so they stay crisp at every size."
              center
            />
          </Reveal>

          <div className="phone-grid">
            {screens.map((item, index) => (
              <Reveal key={item.screen} delay={(index % 3) * 80}>
                <div className="phone-item">
                  <PhoneMockup screen={item.screen} />
                  <div className="phone-item__text">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Feature explanations"
              title="What the app does, without exaggerating"
              text="These are the implemented interactions of the Flutter application as described by the working build."
              center
            />
          </Reveal>
          <div className="grid-3">
            {appFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 55}>
                <div className="feature-card">
                  <div className="feature-card__icon">
                    <i className={`bi ${feature.icon}`} aria-hidden="true" />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="Application workflow"
                title="From sign-in to the review queue"
                text="Five steps connect the phone to the portals. Nothing is uploaded before a folder is chosen."
              />
              <div className="workflow">
                {appWorkflow.map((step, index) => (
                  <div className="workflow-step" key={step}>
                    <span className="workflow-step__index">0{index + 1}</span>
                    <div>
                      <p style={{ margin: 0, color: "rgba(207,224,243,.88)", fontSize: "0.9rem" }}>{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="mockup-frame" style={{ display: "flex", justifyContent: "center" }}>
                <PhoneMockup screen="document" />
              </div>
              <p className="text-muted-vault center" style={{ fontSize: "0.76rem", marginTop: "16px", color: "rgba(184,207,232,.7)" }}>
                Concept preview · document detail view
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <Reveal className="demo-note">
            <i className="bi bi-info-circle" aria-hidden="true" />
            <p>
              <strong>Real versus concept:</strong> the welcome, login, folder list, upload confirmation
              and account drawer screenshots in the gallery are real captures from the Flutter build. The
              phone frames on this page are illustrative mockups used for layout, not screenshots.
            </p>
          </Reveal>

          <div className="btn-row mt-32">
            <Button to="/gallery" icon="bi-images">
              View real app screenshots
            </Button>
            <Button to="/modules/user" variant="outline" iconRight="bi-arrow-right">
              Continue to the User Module
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Follow a document from the phone into the portal"
              text="The User Module page shows the workspace a capture lands in, with a working sample document filter."
              actions={[
                { to: "/modules/user", label: "Open the user module", icon: "bi-person-badge" },
                { to: "/modules/manager", label: "Manager review flow", variant: "ghost", icon: "bi-people" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
