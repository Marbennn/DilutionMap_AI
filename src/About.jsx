import React from 'react';
import './about.css';

const asset = (name) => `/assets/about/${name}`;

const facts = [
  ['4 Docs', 'Document Matching Scope', 'PO · DR · Invoice · Payment'],
  ['PHP (₱)', 'Default Currency', 'Multi-currency workspace ready'],
  ['100% Human', 'Decision Authority', 'Auditable controller approval'],
];

const capabilities = [
  'Supports mixed PDF scans, camera captures, and multi-page vendor statements',
  'Flags damaged goods, short shipments, duplicate billing, and pricing mismatches',
  'Built around strict role separation for Users, Operations Admins, and Super Admins',
];

const principles = [
  ['eye', 'Optical Traceability First', 'Every read number and handwritten deduction links back to its exact highlighted spot on the original invoice, PO, or delivery receipt.'],
  ['scales', 'Human-Led Financial Control', 'DilutionMap AI never auto-approves payments or changes accounting books. Finance controllers review, adjust, and approve every issue.'],
  ['file', 'Built for Paper-Heavy Supply Chains', 'Engineered for distributors, wholesalers, and manufacturers across the Philippines where thermal delivery slips meet printed supplier statements.'],
];

const team = [
  ['elena.png', 'Elena Villareal', 'Head of Financial Operations', '4-doc batch checking rules, Philippine Peso (₱) payout workflows & supplier dispute handling'],
  ['marcus.png', 'Marcus Tan', 'Lead Document Systems Engineer', 'Printed table reading, handwritten margin note extraction & automatic scan cleanup'],
  ['arthur.png', 'Arthur Mendoza', 'Director of Platform Operations', 'Enterprise distributor onboarding, compliance audit trails & multi-tenant SLA reliability'],
];

export default function About({ openPanel }) {
  return (
    <div className="about-page container">
      <header className="about-intro">
        <div className="about-label"><img src={asset('building.svg')} alt="" />About DilutionMap AI</div>
        <h1>Built to protect distributor margins from silent invoice dilution</h1>
        <p>DilutionMap AI was created for finance teams, warehouse auditors, and wholesale operators who still bridge printed invoices with handwritten delivery notes. We turn messy paper trails into clear batch check records before money leaves your account.</p>
      </header>

      <section className="about-purpose" aria-labelledby="about-purpose-heading">
        <article className="about-card about-story">
          <div>
            <p className="about-overline">Why We Exist</p>
            <h2 id="about-purpose-heading">Closing the gap between the warehouse dock and accounts payable</h2>
            <p>In regional distribution and wholesale manufacturing, margin leakage rarely happens inside clean spreadsheets—it hides in scrawled receiving remarks like “8 boxes damaged” or short-shipped quantities on crumpled delivery receipts.</p>
            <p>Our team combined printed table reading with handwriting recognition so finance reviewers can check every price or quantity gap side by side with full scan traceability.</p>
          </div>
          <dl className="about-facts">
            {facts.map(([value, label, details]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="about-fact-value">{value}</dd>
                <dd className="about-fact-detail">{details}</dd>
              </div>
            ))}
          </dl>
        </article>
        <div className="about-operations">
          <figure>
            <img src={asset('inspection-desk.png')} alt="Paper documents on an inspection desk" />
            <figcaption>
              <span>Manila &amp; APAC Supply Chain Operations</span>
              <strong>Side-by-side optical auditability for high-volume AP teams</strong>
            </figcaption>
          </figure>
          <ul>{capabilities.map(text => <li key={text}><img src={asset('check.svg')} alt="" />{text}</li>)}</ul>
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-principles-heading">
        <p className="about-label">Operating Principles</p>
        <h2 id="about-principles-heading">How we design financial verification software</h2>
        <div className="about-grid">
          {principles.map(([icon, title, text]) => (
            <article className="about-card about-principle" key={title}>
              <span className={`about-symbol about-symbol-${icon}`}><img src={asset(icon + '.svg')} alt="" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section about-team" aria-labelledby="about-team-heading">
        <p className="about-label"><img src={asset('leadership.svg')} alt="" />Leadership &amp; Operations</p>
        <h2 id="about-team-heading">The team behind the invoice check workspace</h2>
        <div className="about-grid">
          {team.map(([portrait, name, role, bio]) => (
            <article className="about-card about-person" key={name}>
              <img className="about-portrait" src={asset(portrait)} alt="" loading="lazy" width="56" height="56" />
              <div><h3>{name}</h3><p className="about-role">{role}</p><p>{bio}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section about-card about-cta">
        <div>
          <h2 className="about-label"><img src={asset('badge.svg')} alt="" />Explore the Technical Pipeline or Launch a Live Workspace</h2>
          <p>See how printed scanning, handwriting reading, and 4-document payout checks work step by step, or sign in to inspect sample distributor batches directly.</p>
        </div>
        <div className="about-actions">
          <a href="/how-it-works">How It Works</a>
          <button type="button" onClick={() => openPanel('workspace')}>Open Workspace <img src={asset('arrow.svg')} alt="" /></button>
        </div>
      </section>
    </div>
  );
}
