import React, { useState } from 'react';
import './overview-content.css';

const art = '/assets/overview/';
const arrow = <img src={art + 'arrow.svg'} alt="" width="16" height="16" />;
const solutions = [
  ['Printed Extraction', 'Invoices & purchase orders', 'PaddleOCR parses multi-column line items, unit prices, and totals directly into a unified JSON schema.', art + 'printed-invoices.png'],
  ['Cross-Document Graph', 'Four-way transaction matching', 'Links purchase orders, delivery receipts, invoices, and payment records to surface billing drift before payout.', '/assets/hero/financial-ledgers.png'],
  ['Handwritten Audit', 'Receiving notes & impact sim', 'TrOCR isolates handwritten notes like "8 boxes damaged" and models net deduction scenarios automatically.', art + 'delivery-receipt.png'],
];
const metrics = [
  ['1,420+', 'Finance teams active'], ['99.2%', 'PaddleOCR printed accuracy'],
  ['$268.3k', 'Audited batch volume'], ['27', 'Interactive role screens'],
];
const modules = [
  ['Invoices', 'PaddleOCR tables', 'invoice.svg', '#fef9c3', '#fef08a', 'Review invoice line items, quantities, prices, and totals extracted from printed tables.'],
  ['Purchase Orders', 'Contract rates', 'order.svg', '#fb923c', '#ea580c', 'Compare purchase order quantities and agreed unit prices with the supplier invoice.'],
  ['Handwritten Notes', 'TrOCR crop engine', 'handwriting.svg', '#a78bfa', '#7c3aed', 'Review handwritten notes from the receiving dock alongside the printed document.'],
  ['Delivery Receipts', 'Damage & shortage', 'receipt.svg', '#f472b6', '#db2777', 'Check delivered quantities and record the impact of damaged or short-shipped goods.'],
  ['Payment Records', 'Short-pay audit', 'invoice.svg', '#0ea5e9', '#0369a1', 'Compare recorded payments with the matched invoice and its verified adjustments.'],
  ['AI Matching', '4-way doc linking', '/assets/how/match.svg', '#818cf8', '#4f46e5', 'Follow a transaction across its purchase order, delivery receipt, invoice, and payment record.'],
  ['Impact Simulation', 'Deduction modeling', '/assets/how/calculator.svg', '#2dd4bf', '#0f766e', 'Estimate how a verified quantity or price discrepancy changes the proposed payout.'],
  ['Discrepancy Audit', 'Region traceability', '/assets/how/scan.svg', '#38bdf8', '#0369a1', 'Trace each discrepancy to the source document region that supports it.'],
  ['Reports & Export', 'CSV & JSON summaries', 'invoice.svg', '#fb7185', '#be123c', 'Review transaction summaries and prepare a report of verified discrepancies.'],
  ['Admin & Governance', 'Role portals & logs', '/assets/how/shield.svg', '#a16207', '#713f12', 'Administrative roles manage access, platform settings, and audit logs.'],
  ['SDG 8 & 9 Impact', 'How it works', '/assets/brand/how.svg', '#fef08a', '#fde047', 'The document workflow supports productive work and digital innovation in paper-heavy supply chains.'],
];
const batches = [
  { id: 'INV-001', initials: 'MB', supplier: 'MetroBuild Hardware Supply', batch: 'Q4 MetroBuild Hardware Shipment', impact: 8000, confidence: '97.6%', issue: '8 boxes of Product A marked damaged on Delivery Receipt', amount: 100000, daysAgo: 0 },
  { id: 'INV-014', initials: 'PA', supplier: 'Pacific Agri-Cold Logistics', batch: 'Cold-Chain Warehouse Receiving #14', impact: 1350, confidence: '96.9%', issue: '3 crates short-shipped against PO-8904', amount: 37800, daysAgo: 2 },
  { id: 'INV-009', initials: 'LS', supplier: 'Luzon Steel & Fasteners Corp', batch: 'Fasteners Bulk Replenishment', impact: 2200, confidence: '96.4%', issue: 'Short-pay remittance of ₱2,200 tied to 5 damaged boxes', amount: 45000, daysAgo: 4 },
  { id: 'INV-882', initials: 'VM', supplier: 'Visayas Medical Distributors', batch: 'Visayas Medical Gauze & Sterile Lot', impact: 0, confidence: '99.1%', issue: 'Ordered, delivered, and invoiced amounts are balanced', amount: 69500, daysAgo: 13 },
  { id: 'INV-740', initials: 'AC', supplier: 'Apex Corrugated Packaging Inc.', batch: 'Central Depot Packaging Pallets', impact: 3600, confidence: '97.2%', issue: 'A ₱3,600 pricing difference was flagged on the packaging invoice', amount: 36000, daysAgo: 42 },
];
const periods = { Today: 0, 'This week': 4, 'This month': 26, 'All time': Infinity };
const peso = value => '₱' + value.toLocaleString('en-US');

function Solutions({ openPanel }) {
  return <section className="ov-solutions" id="modules" aria-labelledby="solutions-heading">
    <div className="container">
      <header className="ov-solutions-head">
        <div>
          <div className="ov-kicker">Our Solutions · Audit-Ready Reconciliation</div>
          <h2 id="solutions-heading">Validating what your paper trail actually records</h2>
        </div>
        <p>Printed invoices, purchase orders, and handwritten delivery notes fused into one auditable ledger—so every deduction traces back to its exact pixel region.</p>
      </header>
      <div className="ov-solutions-grid">
        {solutions.map(([label, title, description, src]) =>
          <button key={label} className="ov-solution" onClick={() => openPanel({ title, description })}>
            <img className="ov-card-photo" src={src} alt="" loading="lazy" />
            <span className="ov-solution-top"><span>[{label}]</span><span className="ov-arrow-disc"><img src={art + 'card-arrow.svg'} width="14" height="14" alt="" /></span></span>
            <span className="ov-solution-bottom"><strong>{title}</strong><span>{description}</span></span>
          </button>
        )}
      </div>
      <dl className="ov-metrics">{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </section>;
}

function HubIntro({ openPanel }) {
  return <header className="ov-hub-intro">
    <div className="ov-kicker">Interactive Workspace Hub</div>
    <h2 id="workspace-heading">Reconcile <span className="ov-doc-stack" aria-hidden="true">{['invoice', 'order', 'handwriting', 'receipt'].map(name =>
      <span key={name}><img width="16" height="16" src={art + name + '.svg'} alt="" /></span>)}</span> financial<br /> records with zero blind spots</h2>
    <div className="ov-actions">
      <button className="button primary" onClick={() => openPanel('workspace')}>Start reconciliation {arrow}</button>
      <a href="/how-it-works" className="button secondary">How it works</a>
      <span className="ov-social"><span className="ov-faces">{['elena', 'marcus', 'arthur'].map(person => <img key={person} src={'/assets/about/' + person + '.png'} width="32" height="32" alt="" loading="lazy" />)}</span>+1,420 finance teams</span>
    </div>
  </header>;
}

function Featured({ openPanel }) {
  return <section className="ov-featured" aria-label="Featured Hybrid OCR Verification">
    <div className="ov-featured-top"><strong><img src={art + 'check.svg'} width="16" height="16" alt="" />Featured Hybrid OCR Verification</strong><time dateTime="2026-11-27">Friday, Nov 27, 2026</time></div>
    <div className="ov-featured-body">
      <span className="ov-id"><small>INV</small>001</span>
      <div className="ov-featured-copy"><small>Delivery Receipt · MetroBuild Hardware Supply</small>
        <h3>DR-2026-001 · Product A</h3>
        <p>PaddleOCR read 100 units @ ₱1,000; TrOCR captured handwritten <em>"8 boxes damaged"</em>.</p>
      </div>
      <div className="ov-impact"><small>Simulated impact</small><strong>-₱8,000</strong></div>
      <button className="button primary" onClick={() => openPanel('scan')}>Inspect OCR <img src={art + 'card-arrow.svg'} alt="" width="14" height="14" /></button>
    </div>
  </section>;
}

function Ledger({ showBatch }) {
  const [period, setPeriod] = useState('All time');
  const visible = batches.filter(batch => batch.daysAgo <= periods[period]);
  return <section className="ov-panel ov-ledger" aria-label="Reconciliation ledger">
    <header className="ov-ledger-head">
      <div aria-live="polite"><span>Reconciliation ledger</span><h3>{peso(visible.reduce((sum, row) => sum + row.amount, 0))} audited volume</h3></div>
      <div className="ov-periods" aria-label="Filter sample ledger by period" role="group">
        {Object.keys(periods).map(key => <button key={key} aria-pressed={key === period} onClick={() => setPeriod(key)}>{key}</button>)}
      </div>
    </header>
    <ol className="ov-batches">{visible.map((row, index) => <li key={row.id}>
      <button onClick={() => showBatch(row)}>
        <span className="ov-rank" aria-hidden="true">{index + 1}</span><span className={'ov-initials' + (row.impact ? '' : ' is-balanced')}>{row.initials}</span>
        <span className="ov-batch"><strong>{row.supplier}</strong><small>{row.id} · {row.batch}</small></span>
        <span className="ov-batch-amount"><strong className={row.impact ? '' : 'ov-balanced'}>{row.impact ? '-' + peso(row.impact) : 'Balanced'}</strong><small>{row.confidence} OCR</small></span>
      </button></li>)}</ol>
  </section>;
}

function ModuleIndex({ openPanel }) {
  const showIndex = () => openPanel({title: 'Platform screen index', description: 'The 27 screens cover four access roles. Screens 01–02 introduce the platform, 03–06 handle account access, and 07–15 support analysis, verification, and reporting. Screens 16–20 support administrators and 21–27 cover platform governance.'});
  return <>
    <div className="ov-core-line"><span>Core workflow <strong>27 Screens</strong></span><span>PaddleOCR · TrOCR · OpenCV</span></div>
    <section className="ov-panel ov-index" aria-labelledby="module-heading">
      <div className="ov-panel-head"><h3 id="module-heading">Platform modules</h3><button onClick={showIndex}>View index</button></div>
      <div className="ov-tiles">
        {modules.map(([title, label, icon, start, end, description], index) => (
          <button key={title} className={'ov-tile' + (index === 0 || index === 10 ? ' ov-tile-yellow' : '')} style={{'--tile-start': start, '--tile-end': end}} onClick={() => openPanel({ title, description })}>
            <strong>{title}</strong><small>{label}</small><img aria-hidden="true" alt="" src={icon.startsWith('/') ? icon : art + icon} />
          </button>
        ))}
        <button className="ov-tile ov-all" onClick={showIndex}><strong>All 27 screens</strong><small>4 access roles</small><span aria-hidden="true">→</span></button>
      </div>
    </section>
  </>;
}

function Variance({ showBatch }) {
  const [expanded, setExpanded] = useState(false);
  const visible = batches.filter(row => row.impact).slice(0, expanded ? undefined : 3);
  return <section className="ov-panel ov-variance">
    <div className="ov-panel-head"><h3>Highest variance detected</h3><button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Show less' : 'See all'}</button></div>
    <div className="ov-variance-list">{visible.map(row => <button onClick={() => showBatch(row)} key={row.id}>
      <span className="ov-trend" aria-hidden="true">↘</span>
      <span><strong>{row.id} · {row.supplier}</strong><small>{row.issue}</small></span>
      <b>{peso(row.impact)}</b>
    </button>)}</div>
  </section>;
}

export default function OverviewContent({ openPanel }) {
  const showBatch = row => openPanel({ title: row.supplier, description: row.id + ' · ' + row.batch + '. ' + row.issue + '. Audited volume ' + peso(row.amount) + ' · ' + row.confidence + ' OCR.' });
  return <div className="ov-content">
    <Solutions openPanel={openPanel} />
    <section className="container ov-hub" id="workspace" aria-labelledby="workspace-heading">
      <div className="ov-hub-grid">
        <div className="ov-column"><HubIntro openPanel={openPanel} /><Featured openPanel={openPanel} /><Ledger showBatch={showBatch} /></div>
        <div className="ov-column"><ModuleIndex openPanel={openPanel} /><Variance showBatch={showBatch} /></div>
      </div>
      <div className="ov-cta">
        <div><h2>Verify printed invoices and handwritten delivery notes in one workspace</h2>
          <p>Review side-by-side OCR bounding boxes, simulate invoice deductions before payout, or switch roles to preview Admin and Super Admin governance screens.</p></div>
        <div className="ov-actions"><button className="button primary" onClick={() => openPanel('workspace')}>Sign in to workspace {arrow}</button><button className="button secondary" onClick={() => openPanel('signup')}>Create business account</button></div>
      </div>
    </section>
  </div>;
}
