import Link from "next/link";
import { IconArrowRight, IconSearch } from "@/components/icons";

const DRAWS = [
  { label: "Audited run", short: "Initial run", value: "0.95%", width: "15.5%" },
  { label: "Independent redraw 1", short: "Redraw 1", value: "5.66%", width: "92.5%" },
  { label: "Independent redraw 2", short: "Redraw 2", value: "6.12%", width: "100%" },
];

export default function Home() {
  return (
    <main>
      <div className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-mark" /> ACL 2026 citation audit
            </p>
            <h1 id="hero-title">
              The paper exists.
              <br />
              Does it <em>say that?</em>
            </h1>
            <p className="lede">
              We checked every reference in 4,459 ACL 2026 papers, then read
              the sources behind sampled claim citations.
            </p>
            <div className="hero-actions">
              <Link href="/report" className="btn">
                Explore the audit <IconArrowRight className="btn-icon" />
              </Link>
              <Link href="/check" className="text-link">
                Request a check <IconArrowRight className="btn-icon" />
              </Link>
            </div>
          </div>
          <section className="evidence-board" aria-label="Audit findings">
            <div className="board-brief">
              <h2>Reference existence</h2>
              <p className="board-total">
                2 <span>of 209,985 references</span>
              </p>
              <p>These references pointed to papers that do not exist.</p>
            </div>
            <div className="board-brief">
              <h2>Support defects in sampled citations</h2>
              <dl className="board-rates">
                {DRAWS.map((draw) => (
                  <div key={draw.label}>
                    <dt>{draw.short}</dt>
                    <dd>{draw.value}</dd>
                  </div>
                ))}
              </dl>
              <p>Neither redraw reproduced the initial rate.</p>
            </div>
          </section>
        </section>
      </div>

      <section className="findings" aria-labelledby="findings-title">
        <div className="shell">
          <div className="section-heading">
            <h2 id="findings-title">How the findings were measured</h2>
          </div>
          <div className="findings-grid">
            <div className="existence-finding">
              <div className="finding-topline">
                <span>Reference existence</span>
                <span>Full corpus · L1</span>
              </div>
              <h3>Manual verification of 12 leads</h3>
              <p>
                Nine leads were metadata errors on real works and one pointed to
                a GitHub repository. The remaining two pointed to papers that
                do not exist.
              </p>
              <div className="finding-caption">0.001% of all references</div>
            </div>
            <div className="replication-finding">
              <div className="finding-topline">
                <span>Claim support</span>
                <span>Sampled · L2</span>
              </div>
              <h3>Three samples of 100 papers</h3>
              <p>
                In the audited run, 20 of 2,110 claim citations were confirmed
                to have support defects after second-stage review.
              </p>
              <div
                className="draws"
                aria-label="Support defect rates across three runs"
              >
                {DRAWS.map((draw) => (
                  <div className="draw" key={draw.label}>
                    <div className="draw-label">
                      <span>{draw.label}</span>
                      <strong>{draw.value}</strong>
                    </div>
                    <div className="draw-track">
                      <span style={{ width: draw.width }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="finding-note">
                The two redraws pool to 5.90% [5.12%, 6.80%] across
                3,033 claim citations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="method-section shell" aria-labelledby="method-title">
        <div className="method-intro">
          <p className="section-label">The method</p>
          <h2 id="method-title">A finding has to survive its own challenge.</h2>
          <p>
            Automated checks generate leads, not verdicts. We make their limits
            visible and review the evidence before calling anything a finding.
          </p>
          <Link href="/report" className="text-link">
            Read the method in full <IconArrowRight className="btn-icon" />
          </Link>
        </div>
        <div className="method-list">
          <div>
            <span>01</span>
            <div>
              <h3>Find the work</h3>
              <p>
                Resolve each reference against scholarly indexes, then inspect
                unresolved entries.
              </p>
            </div>
          </div>
          <div>
            <span>02</span>
            <div>
              <h3>Read the evidence</h3>
              <p>
                For claim citations, retrieve the cited paper and locate
                passages that bear on the claim.
              </p>
            </div>
          </div>
          <div>
            <span>03</span>
            <div>
              <h3>Try to refute the flag</h3>
              <p>
                A second-stage reviewer checks whether a benign reading or
                retrieval error explains it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="check-invite">
        <div className="shell check-invite-inner">
          <div>
            <p className="section-label">Single-paper audit</p>
            <h2>Bring your own paper into focus.</h2>
            <p>
              Use an arXiv ID to examine a paper’s references and claim citations.
              If the service is paused, you can request a check.
            </p>
          </div>
          <Link href="/check" className="btn btn-light">
            <IconSearch className="btn-icon" /> Request a check{" "}
            <IconArrowRight className="btn-icon" />
          </Link>
        </div>
      </section>
    </main>
  );
}
