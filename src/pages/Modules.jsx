import Button from "../components/Button.jsx";
import ModuleCard from "../components/ModuleCard.jsx";
import PageHero from "../components/PageHero.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import { modules } from "../data/modules.js";

const comparison = [
  {
    role: "User",
    access: "Mobile app only",
    creates: "Nothing — account is issued by a manager",
    sees: "Own folders and documents",
    boundary: "No admin or manager screens",
  },
  {
    role: "Manager",
    access: "Portal, logged in as manager",
    creates: "Field user accounts up to a quota",
    sees: "Own group's users, folders and uploads",
    boundary: "Cannot open another manager's panel",
  },
  {
    role: "Admin",
    access: "Portal, logged in as company admin",
    creates: "Managers and company users",
    sees: "Whole company: usage, users, all media",
    boundary: "Cannot cross into another company",
  },
];

export default function Modules() {
  return (
    <>
      <PageHero
        eyebrow="Modules overview"
        title="Three roles, one connected document system"
        text="ScanVault separates responsibility instead of hiding it. The admin configures the workspace, the manager runs a team, and the user captures documents from the field."
        breadcrumb={[{ label: "Modules" }]}
        note="Each card opens a full module page with previews and workflows."
      />

      <section className="section">
        <div className="container-vault">
          <div className="grid-3">
            {modules.map((module, index) => (
              <Reveal key={module.slug} delay={index * 90}>
                <ModuleCard module={module} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <SectionTitle
              eyebrow="Side by side"
              title="What changes between the three modules"
              text="The differences are deliberate. Capacity, visibility and creation rights all move upward with responsibility."
            />
          </Reveal>

          <Reveal>
            <div className="table-wrap">
              <table className="table-vault">
                <thead>
                  <tr>
                    <th scope="col">Role</th>
                    <th scope="col">Where they work</th>
                    <th scope="col">Can create</th>
                    <th scope="col">Visibility</th>
                    <th scope="col">Hard boundary</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.role}>
                      <th scope="row" style={{ textTransform: "none", letterSpacing: 0, background: "transparent", fontSize: "0.9rem", color: "var(--ink)" }}>
                        {row.role}
                      </th>
                      <td>{row.access}</td>
                      <td>{row.creates}</td>
                      <td>{row.sees}</td>
                      <td>{row.boundary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-vault">
          <div className="split">
            <Reveal>
              <SectionTitle
                eyebrow="How modules communicate"
                title="Shared data, separate scopes"
                text="All three modules read and write through the same Laravel API and MySQL database. What differs is the query scope applied by the backend for each authenticated role."
              />
              <ul className="check-list">
                <li>
                  <strong>Admin creates a manager</strong> inside a company and allocates a user limit.
                </li>
                <li>
                  <strong>Manager creates field users</strong>; the API refuses once the quota is used.
                </li>
                <li>
                  <strong>User uploads a document</strong> into a folder; storage records the owner and
                  folder path.
                </li>
                <li>
                  <strong>Manager and admin read the same records</strong> through role-scoped queries,
                  never through unrestricted table access.
                </li>
              </ul>
              <Button to="/modules/admin" iconRight="bi-arrow-right" className="mt-32">
                Read the admin module
              </Button>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="panel panel--navy">
                <h3 style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  Module map
                </h3>
                <div className="workflow">
                  {[
                    { label: "Laravel REST API", text: "Single entry point for every role" },
                    { label: "MySQL relational data", text: "Users, folders, documents, limits" },
                    { label: "File storage drivers", text: "Uploaded images and PDFs" },
                    { label: "Sanctum token guard", text: "Authenticates app and portal requests" },
                  ].map((item, index) => (
                    <div className="workflow-step" key={item.label}>
                      <span className="workflow-step__index">0{index + 1}</span>
                      <div>
                        <h4>{item.label}</h4>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Not sure where to start?"
              text="Begin with the user module to understand the app, then follow the data up through the manager and admin views."
              actions={[
                { to: "/modules/user", label: "Start with the user module", icon: "bi-phone" },
                { to: "/about", label: "Project background", variant: "ghost", icon: "bi-journal-text" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
