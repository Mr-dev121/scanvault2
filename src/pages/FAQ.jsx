import { useState } from "react";
import Button from "../components/Button.jsx";
import PageHero from "../components/PageHero.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { faqs } from "../data/faq.js";

export default function FAQ() {
  const [openItems, setOpenItems] = useState([0]);

  const toggleItem = (index) => {
    setOpenItems((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index],
    );
  };

  const allOpen = openItems.length === faqs.length;

  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Straight answers about ScanVault"
        text="What the system does, how the roles differ, which technologies are used and — importantly — which parts of this website are demonstrations."
        breadcrumb={[{ label: "FAQ" }]}
        note="12 questions · expand each one for the full answer"
      />

      <section className="section">
        <div className="container-vault">
          <div className="split split--wide-right split--start">
            <Reveal>
              <SectionTitle
                eyebrow="Before you ask"
                title="Read this if you only have one minute"
                text="ScanVault is a document scanning ecosystem, not a photo gallery with a login screen. The product has three role boundaries, a folder hierarchy and enforced capacity limits."
              />
              <p>
                The website you are reading is the presentation layer for ScanVault. It explains the
                product, shows real screenshots of the app and portal, and rebuilds key interfaces as
                labelled previews.
              </p>
              <div className="demo-note">
                <i className="bi bi-info-circle" aria-hidden="true" />
                <p>
                  No live scanning, production login, cloud upload or email delivery happens on this
                  domain. Anything interactive here is a front-end demonstration.
                </p>
              </div>
              <div className="btn-row mt-32">
                <Button to="/contact" icon="bi-chat-dots">
                  Ask something else
                </Button>
                <Button to="/about" variant="outline" iconRight="bi-arrow-right">
                  Project background
                </Button>
              </div>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <div className="d-flex justify-content-between align-items-center mb-3" style={{ gap: "12px", flexWrap: "wrap" }}>
                <h2 style={{ fontSize: "1.2rem", marginBottom: 0 }}>All questions</h2>
                <button
                  type="button"
                  className="filter-btn"
                  onClick={() => setOpenItems(allOpen ? [] : faqs.map((_, index) => index))}
                  aria-pressed={allOpen}
                >
                  {allOpen ? "Collapse all" : "Expand all"}
                </button>
              </div>

              <div className="faq-list">
                {faqs.map((item, index) => {
                  const isOpen = openItems.includes(index);
                  return (
                    <div key={item.question} className={`accordion-vault ${isOpen ? "is-open" : ""}`}>
                      <h3 style={{ margin: 0 }}>
                        <button
                          type="button"
                          id={`faq-trigger-${index}`}
                          className="accordion-trigger"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${index}`}
                          onClick={() => toggleItem(index)}
                        >
                          <span>
                            <span style={{ color: "var(--teal)", fontSize: "0.78rem", display: "block", fontWeight: 700, letterSpacing: "0.08em" }}>
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            {item.question}
                          </span>
                          <span className="accordion-trigger__sign" aria-hidden="true">
                            <i className="bi bi-chevron-down" />
                          </span>
                        </button>
                      </h3>
                      <div
                        className="accordion-panel"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        inert={!isOpen}
                      >
                        <div className="accordion-panel__inner">
                          <div className="accordion-panel__content">
                            <p>{item.answer}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-vault">
          <Reveal>
            <CTA
              title="Still have a question for the team?"
              text="Send a demonstration message from the contact page, or review the documentation files included with the project."
              actions={[
                { to: "/contact", label: "Contact the team", icon: "bi-envelope" },
                { to: "/gallery", label: "See the screenshots", variant: "ghost", icon: "bi-images" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
