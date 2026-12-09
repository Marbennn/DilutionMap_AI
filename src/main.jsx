import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './base.css';
import Hero from './Hero';
import OverviewContent from './OverviewContent';
import HowItWorks from './HowItWorks';
import About from './About';

const pages = [
  { href: '/', label: 'Overview', icon: 'overview' },
  { href: '/how-it-works', label: 'How It Works', icon: 'how' },
  { href: '/about-us', label: 'About Us', icon: 'about' },
];
const asset = (name) => '/assets/brand/' + name + '.svg';

function Brand({ footer = false }) {
  return <a href="/" className="brand" aria-label="DilutionMap AI overview">
    <img src={asset(footer ? 'footer-logo' : 'logo')} alt="" />
    <span><em>Dilution</em>Map AI</span>
  </a>;
}

function Header({ current, openPanel }) {
  return <header className="site-header">
    <div className="topbar">
      <Brand />
      <nav className="public-nav" aria-label="Primary navigation">
        {pages.map(page => <a key={page.href} href={page.href} aria-current={page === current ? 'page' : undefined}>
          <span className="nav-icon"><img src={asset(page.icon)} alt="" /></span>{page.label}
        </a>)}
      </nav>
      <button className="workspace-link" onClick={() => openPanel('workspace')}>
        Open Workspace <img src={asset('arrow')} alt="" />
      </button>
    </div>
  </header>;
}

function Footer({ openPanel }) {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-main">
        <div className="footer-brand"><Brand footer /><span>Smart printed &amp; handwritten invoice checking workspace</span></div>
        <nav aria-label="Footer navigation">
          <a href="/how-it-works">Architecture &amp; SDGs</a>
          <a href="/about-us">About Us</a>
          <button onClick={() => openPanel('terms')}>Terms of Service</button>
          <button onClick={() => openPanel('privacy')}>Privacy Notice</button>
          <button onClick={() => openPanel('workspace')}>Account Access</button>
        </nav>
      </div>
      <div className="footer-bottom">
        <span className="footer-credit">Brought to you by <a href="/about-us">Boom Technologies Inc. <img src={asset('external')} alt="" /></a></span>
        <span>© 2026 DilutionMap AI. All rights reserved.</span>
      </div>
    </div>
  </footer>;
}

const panels = {
  workspace: { title: 'Open workspace', description: 'Explore a sample reconciliation in the public workspace preview. Account sign-in will be available in the account access screens.' },
  signup: { title: 'Create business account', description: 'Business registration is part of the upcoming account access screens. You can explore the sample workspace now.' },
  scan: { title: 'INV-001 · MetroBuild Hardware Supply', description: 'Compare the printed invoice entry with the receiving note for Product A.' },
  privacy: { title: 'Privacy Notice', description: 'This frontend preview uses sample records. The full privacy notice will accompany account access.' },
  terms: { title: 'Terms of Service', description: 'This is a frontend preview with sample reconciliation data. The terms of service will accompany account access.' },
};

function DetailPanel({ panel, close }) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    if (!panel || !el) return;
    el.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      el.close();
    };
  }, [panel]);
  if (!panel) return null;
  const content = typeof panel === 'string' ? panels[panel] : panel;
  if (!content) return null;
  return <dialog ref={dialog} className="detail-panel" aria-labelledby="detail-title" onCancel={close}
    onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="detail-inner">
      <button type="button" className="panel-close" onClick={close} aria-label="Close dialog" autoFocus>×</button>
      <h2 id="detail-title">{content.title}</h2>
      <p>{content.description}</p>
      {panel === 'scan' && <dl className="scan-details">
        <div><dt>PaddleOCR · Printed invoice</dt><dd>100 units × ₱1,000</dd></div>
        <div><dt>TrOCR · Handwritten delivery note</dt><dd>“8 boxes damaged”</dd></div>
        <div><dt>Simulated deduction</dt><dd>₱8,000</dd></div>
        <div><dt>Adjusted payout</dt><dd>₱92,000</dd></div>
      </dl>}
      {['workspace','signup'].includes(panel) && <a className="button primary" href="/#workspace" onClick={close}>Explore sample workspace →</a>}
    </div>
  </dialog>;
}

function App() {
  const [panel, setPanel] = useState(null);
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const current = pages.find(page => page.href === path) || pages[0];
  useEffect(() => {
    document.title = current.label + ' | DilutionMap AI';
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [current]);
  return <div className={current === pages[0] ? 'public-site' : 'public-site inner-page'}>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header current={current} openPanel={setPanel} />
    <main id="main">
      {current === pages[0] && <><Hero /><OverviewContent openPanel={setPanel} /></>}
      {current === pages[1] && <HowItWorks openPanel={setPanel} />}
      {current === pages[2] && <About openPanel={setPanel} />}
    </main>
    <Footer openPanel={setPanel} />
    <DetailPanel panel={panel} close={() => setPanel(null)} />
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
