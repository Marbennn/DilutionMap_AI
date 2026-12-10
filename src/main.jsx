import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './base.css';
import Hero from './Hero';
import OverviewContent from './OverviewContent';
import HowItWorks from './HowItWorks';
import About from './About';
import AuthPage from './AuthPage';
import AuthVerification from './AuthVerification';
import { ForgotPassword, ResetPassword } from './AuthRecovery';
import Dashboard from './Dashboard';
import WorkspaceShell from './WorkspaceShell';

const pages = [
  { href: '/', label: 'Overview', icon: 'overview' },
  { href: '/how-it-works', label: 'How It Works', icon: 'how' },
  { href: '/about-us', label: 'About Us', icon: 'about' },
];
const signIn = { href: '/sign-in', label: 'Sign In' };
const signUp = { href: '/sign-up', label: 'Create Workspace' };
const verifyEmail = { href: '/verify-email', label: 'Verify Your Email' };
const twoFactor = { href: '/two-factor', label: 'Two-Factor Verification' };
const forgotPassword = { href: '/forgot-password', label: 'Forgot Password' };
const resetPassword = { href: '/reset-password', label: 'Reset Password' };
const dashboard = { href: '/dashboard', label: 'Invoice Check Dashboard' };
const routes = [...pages, signIn, signUp, verifyEmail, twoFactor, forgotPassword, resetPassword, dashboard];
const sampleVerificationEmail = 'elena.v@metrodistributors.ph';
const sampleRecoveryEmail = 'name@company.com';
const previewSessionKey = 'dilutionmap.workspace-preview';
const asset = (name) => '/assets/brand/' + name + '.svg';
const pageFor = (pathname) => routes.find(page => page.href === (pathname.replace(/\/+$/, '') || '/'));

function readPreviewSession() {
  try {
    return window.sessionStorage.getItem(previewSessionKey) === 'active';
  } catch {
    return false;
  }
}

function writePreviewSession(active) {
  try {
    if (active) window.sessionStorage.setItem(previewSessionKey, 'active');
    else window.sessionStorage.removeItem(previewSessionKey);
  } catch {
    // The demo session also works in memory when browser storage is disabled.
  }
}

function Brand({ footer = false }) {
  return <a href="/" className="brand" aria-label="DilutionMap AI overview">
    <img src={asset(footer ? 'footer-logo' : 'logo')} alt="" />
    <span><em>Dilution</em>Map AI</span>
  </a>;
}

function Header({ current, workspaceHref }) {
  return <header className="site-header">
    <div className="topbar">
      <Brand />
      <nav className="public-nav" aria-label="Primary navigation">
        {pages.map(page => <a key={page.href} href={page.href} aria-current={page === current ? 'page' : undefined}>
          <span className="nav-icon"><img src={asset(page.icon)} alt="" /></span>{page.label}
        </a>)}
      </nav>
      <a className="workspace-link" href={workspaceHref}>
        Open Workspace <img src={asset('arrow')} alt="" />
      </a>
    </div>
  </header>;
}

function Footer({ openPanel, workspaceHref }) {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-main">
        <div className="footer-brand"><Brand footer /><span>Smart printed &amp; handwritten invoice checking workspace</span></div>
        <nav aria-label="Footer navigation">
          <a href="/how-it-works">Architecture &amp; SDGs</a>
          <a href="/about-us">About Us</a>
          <button onClick={() => openPanel('terms')}>Terms of Service</button>
          <button onClick={() => openPanel('privacy')}>Privacy Notice</button>
          <a href={workspaceHref}>Account Access</a>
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
    </div>
  </dialog>;
}

function App() {
  const [panel, setPanel] = useState(null);
  const [location, setLocation] = useState(() => new URL(window.location.href));
  const [previewSession, setPreviewSession] = useState(readPreviewSession);
  const [signInDetails, setSignInDetails] = useState(null);
  const [signUpDetails, setSignUpDetails] = useState(null);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [resetComplete, setResetComplete] = useState(false);
  const requestedPage = pageFor(location.pathname) || pages[0];
  const needsSignIn = requestedPage === dashboard && !previewSession;
  const current = needsSignIn ? signIn : requestedPage;
  const workspaceHref = previewSession ? dashboard.href : signIn.href;
  const isAccountForm = current === signIn || current === signUp;
  const isVerification = current === verifyEmail || current === twoFactor;

  useEffect(() => {
    function syncLocation() {
      setPanel(null);
      setResetComplete(false);
      setLocation(new URL(window.location.href));
    }

    window.addEventListener('popstate', syncLocation);
    return () => window.removeEventListener('popstate', syncLocation);
  }, []);

  useLayoutEffect(() => {
    if (needsSignIn) {
      const destination = new URL(signIn.href, location);
      window.history.replaceState(null, '', destination);
      setLocation(destination);
      return;
    }
    document.title = current.label + ' | DilutionMap AI';
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [current, location, needsSignIn]);

  function navigate(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="/"]');
    if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;

    const destination = new URL(link.href);
    if (destination.origin !== window.location.origin || !pageFor(destination.pathname)) return;

    event.preventDefault();
    goTo(destination);
  }

  function goTo(href, { replace = false } = {}) {
    const destination = new URL(href, window.location.href);
    if (destination.href !== window.location.href) {
      if (replace) window.history.replaceState(null, '', destination);
      else window.history.pushState(null, '', destination);
    }
    setPanel(null);
    setResetComplete(false);
    setLocation(destination);
  }

  function beginVerification(details) {
    if (current === signUp) {
      setSignUpDetails(details);
      goTo(verifyEmail.href);
    } else {
      setSignInDetails(details);
      goTo(twoFactor.href);
    }
  }

  function finishReset(email) {
    setSignInDetails({ email });
    goTo(signIn.href);
    setResetComplete(true);
  }

  function openWorkspace() {
    writePreviewSession(true);
    setPreviewSession(true);
    goTo(dashboard.href, { replace: true });
  }

  function signOut() {
    writePreviewSession(false);
    setPreviewSession(false);
    setSignInDetails(null);
    setSignUpDetails(null);
    setRecoveryEmail('');
    goTo(signIn.href, { replace: true });
  }

  function newCheck() {
    setPanel({
      title: 'New Check',
      description: 'A new check brings together an invoice, purchase order, delivery receipt, and payment record. Try Quick Scan to inspect the sample invoice on this dashboard.',
    });
  }

  if (current === dashboard) {
    return <div onClick={navigate}>
      <a href="#main" className="skip-link">Skip to content</a>
      <WorkspaceShell onSignOut={signOut} onNewCheck={newCheck} openPanel={setPanel}>
        <Dashboard onNewCheck={newCheck} openPanel={setPanel} />
      </WorkspaceShell>
      <DetailPanel panel={panel} close={() => setPanel(null)} />
    </div>;
  }

  return <div className={current === pages[0] ? 'public-site' : 'public-site inner-page'} onClick={navigate}>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header current={current} workspaceHref={workspaceHref} />
    <main id="main">
      {current === pages[0] && <><Hero /><OverviewContent openPanel={setPanel} workspaceHref={workspaceHref} /></>}
      {current === pages[1] && <HowItWorks openPanel={setPanel} />}
      {current === pages[2] && <About workspaceHref={workspaceHref} />}
      {isAccountForm && (
        <AuthPage key={current.href} signup={current === signUp}
          details={current === signUp ? signUpDetails : signInDetails}
          resetComplete={resetComplete} onContinue={beginVerification} openPanel={setPanel} />
      )}
      {isVerification && (
        <AuthVerification key={current.href} signup={current === verifyEmail}
          email={(current === verifyEmail ? signUpDetails?.email : signInDetails?.email) || sampleVerificationEmail}
          onVerified={openWorkspace} />
      )}
      {current === forgotPassword && (
        <ForgotPassword email={recoveryEmail || signInDetails?.email || sampleRecoveryEmail}
          onRequest={setRecoveryEmail} openPanel={setPanel} />
      )}
      {current === resetPassword && (
        <ResetPassword email={recoveryEmail || sampleRecoveryEmail} onComplete={finishReset} />
      )}
    </main>
    <Footer openPanel={setPanel} workspaceHref={workspaceHref} />
    <DetailPanel panel={panel} close={() => setPanel(null)} />
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
