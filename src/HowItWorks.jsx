import React from "react";
import "./how.css";

const engineStages = [
  {
    label: "01. PDF · JPG · PNG · Auto-Cleanup",
    title: "Document Upload & Image Cleanup",
    description: "Upload PDFs or phone photos of your invoices, purchase orders, and delivery receipts. Crooked scans are straightened and faint ink is brightened automatically.",
    icon: "document",
  },
  {
    label: "02. Printed Tables + Handwritten Notes",
    title: "Smart Printed & Handwriting Scan",
    description: 'Reads printed tables like item names, quantities, and unit prices alongside handwritten warehouse notes such as "8 boxes damaged" or "3 items missing".',
    icon: "scan",
  },
  {
    label: "03. 4-Document Comparison",
    title: "Smart Document Matching",
    description: "Links your Purchase Orders, Delivery Receipts, Invoices, and Payment Records together to spot overcharges, missing items, damaged goods, or duplicate bills.",
    icon: "match",
  },
  {
    label: "04. Human-Approved Check Record",
    title: "Payout Testing & Final Approval",
    description: "Check highlighted spots side by side, test payout deductions before sending money, and approve the final record—your team always keeps the final say.",
    icon: "calculator",
  },
];

function Icon({ name }) {
  return <img className="how-icon" src={`/assets/how/${name}.svg`} alt="" />;
}

function WorkflowStep({ number, title, description, children }) {
  return (
    <li className="how-step">
      <div className="how-step-copy">
        <span className="how-step-number" aria-hidden="true">{number}</span>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
      {children}
    </li>
  );
}

function GapExample() {
  return (
    <div className="how-example how-gap">
      <dl className="how-totals">
        {[["Ordered", "₱100,000"], ["Delivered", "₱92,000"], ["Billed", "₱100,000"]].map(([label, amount]) => (
          <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>
        ))}
      </dl>
      <div className="how-net-gap">
        <div className="how-spread"><span>Net gap</span><strong>-₱8,000 gap</strong></div>
        <div className="how-gap-bar" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function HowItWorks({ openPanel }) {
  const openScan = () => openPanel("scan");

  return (
    <div className="how-page container">
      <header className="how-intro">
        <p className="how-eyebrow">How DilutionMap AI Works</p>
        <h1>How DilutionMap AI turns mixed paper documents into verified batch checks</h1>
        <p className="how-lead">Designed for distributors, suppliers, wholesalers, and manufacturers managing high-volume paper trails where printed invoices meet handwritten receiving notes.</p>
      </header>

      <section className="how-workflow" aria-labelledby="how-workflow-title">
        <div className="how-section-heading">
          <div><p className="how-kicker">Simple workflow</p>
            <h2 id="how-workflow-title">From raw paper stack to verified payout</h2>
          </div>
          <a className="how-sandbox" href="/#workspace">Try workflow in sandbox <Icon name="arrow" /></a>
        </div>
        <ol className="how-steps">
          <WorkflowStep number="01" title="Name the batch" description="Set the supplier, invoice reference, and mismatch tolerance in seconds.">
            <div className="how-example how-batch how-spread">
              <span className="how-supplier"><strong>PO-8842</strong> Metro Distributors Inc.</span>
              <span className="how-mono">Strict mode · ±1%</span>
            </div>
          </WorkflowStep>
          <WorkflowStep number="02" title="Upload your papers" description="Drop in your PO, receipt, invoice, and payment slip—click any number to jump to its spot on the scan.">
            <button type="button" className="how-example how-note" onClick={openScan} aria-label="Inspect the source region for the damaged boxes on the sample receipt">
              <span className="how-spread"><span className="how-mono">DR-001 · Scanned margin note</span><span>Click to jump to source region</span></span>
              <span className="how-spread how-note-value"><span>Product A · Billed qty: 100</span><strong>8 boxes damaged</strong></span>
            </button>
          </WorkflowStep>
          <WorkflowStep number="03" title="Find the gap" description="Compare ordered, delivered, and billed totals side by side, then test deductions before paying.">
            <GapExample />
          </WorkflowStep>
          <WorkflowStep number="04" title="Approve and export" description="Confirm the final payout yourself and save an export-ready record to your history.">
            <div className="how-example how-export how-spread">
              <strong><Icon name="check" /> Verified &amp; exported</strong>
              <span className="how-mono">₱92,000 payout · CSV saved</span>
            </div>
          </WorkflowStep>
        </ol>
      </section>

      <section className="how-engine" aria-labelledby="how-engine-title">
        <p className="how-kicker">Under the Hood</p>
        <h2 id="how-engine-title">4-Stage Scan &amp; Matching Engine</h2>
        <div className="how-stage-grid">
          {engineStages.map(({ label, title, description, icon }) => (
            <article className="how-card how-stage" key={title}>
              <div className="how-spread how-stage-label"><span>{label}</span><span className="how-stage-icon"><Icon name={icon} /></span></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="how-card how-control">
        <div className="how-control-copy">
          <h2><span><Icon name="shield" /></span>Human-in-the-Loop Control</h2>
          <p>All calculations and payout tests run strictly on scanned information checked by your team. DilutionMap AI is a decision-support workspace and never automatically releases payments or changes your accounting records.</p>
        </div>
        <div className="how-control-action">
          <p>Try checking the sample <strong>INV-001</strong> receipt directly</p>
          <button className="how-open" type="button" onClick={openScan}>Open Upload &amp; Scan <Icon name="button-arrow" /></button>
        </div>
      </aside>
    </div>
  );
}
