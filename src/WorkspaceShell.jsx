import React, { useEffect, useRef, useState } from 'react';
import './workspace-shell.css';

const workspaceLinks = [
  { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
  { label: 'New Batch', icon: 'batch' },
  {
    label: 'Check History',
    icon: 'history',
    href: '#recent-batches',
  },
  {
    label: 'Reports',
    icon: 'reports',
    description: 'The dashboard compares billed invoices and possible deductions by month. Change the period to review the sample figures.',
  },
];

const profile = {
  label: 'My Profile',
  icon: 'profile',
  description: 'Elena Villanueva\nelena.v@metrodistributors.ph\nAccounts Payable · Metro Distribution',
};

const accountLinks = [
  profile,
  {
    label: 'Account Settings',
    icon: 'settings',
    description: 'This sample workspace uses the Philippine peso (PHP) and the Metro Distribution accounts payable team.',
  },
  {
    label: 'Help & Support',
    icon: 'help',
    description: 'Start with a new batch, then use Pending human review and Recent batch checks to review flagged discrepancies.',
  },
];

const iconShapes = {
  panel: <>
    <rect x="1.5" y="1.5" width="13" height="13" rx="2" fill="currentColor" opacity=".28" />
    <path d="M3.5 1.5h2.3v13H3.5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" fill="currentColor" />
    <path d="m11.3 6-2 2 2 2" stroke="currentColor" fill="none" />
  </>,
  menu: <path d="M2.5 4h11m-11 4h11m-11 4h11" stroke="currentColor" />,
  close: <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" />,
  plus: <path d="M8 3.5v9m-4.5-4.5h9" stroke="currentColor" />,
  batch: <>
    <path d="M4 1.5h4.2L13 6.3V13a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 13V3A1.5 1.5 0 0 1 4 1.5Z" fill="currentColor" opacity=".3" />
    <path d="M9 2v4h4M7.5 8v4m-2-2h4" stroke="currentColor" />
  </>,
  history: <>
    <circle cx="8" cy="8.25" r="5.3" fill="currentColor" opacity=".2" />
    <path d="M2.7 6.8A5.5 5.5 0 1 1 3 11m-.5-7v3h3M8 5v3.3l2.1 1.4" stroke="currentColor" />
  </>,
  reports: <>
    <path d="M4 1.5h4.2L13 6.3V13a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 13V3A1.5 1.5 0 0 1 4 1.5Z" fill="currentColor" opacity=".3" />
    <path d="M9 2v4h4M5.4 12V10m2.4 2V8.2m2.4 3.8V9" stroke="currentColor" />
  </>,
  profile: <>
    <circle cx="8" cy="4.5" r="3" fill="currentColor" opacity=".28" />
    <path d="M2 12.5C2 10.3 4.6 8.6 8 8.6s6 1.7 6 3.9c0 1.3-2.6 2-6 2s-6-.7-6-2Z" fill="currentColor" />
  </>,
  settings: <>
    <path d="m6.1 1.5-.5 1.4-1.2.7L2.9 3l-1.5 2.6 1 1.1v1.6l-1 1.1L3 12l1.4-.4 1.2.7.5 1.5h3l.5-1.5 1.2-.7 1.4.4 1.5-2.6-1-1.1V6.7l1-1.1L12.2 3l-1.4.6-1.2-.7-.5-1.4h-3Z" fill="currentColor" opacity=".3" />
    <circle cx="7.6" cy="7.7" r="2" fill="currentColor" />
  </>,
  help: <>
    <circle cx="8" cy="8" r="6.2" fill="currentColor" />
    <circle cx="8" cy="8" r="3.6" fill="#fff" opacity=".55" />
  </>,
  signout: <>
    <path d="M8.25 2.5H3.5v11h4.75" stroke="currentColor" opacity=".45" />
    <path d="M7 8h7m-3-3 3 3-3 3" stroke="currentColor" />
  </>,
};

function WorkspaceIcon({ name }) {
  if (name === 'dashboard') return <img src="/assets/brand/overview.svg" alt="" />;
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconShapes[name]}
    </svg>
  );
}

function WorkspaceSidebar({ collapsed, onCollapse, onNewCheck, onSignOut, openPanel, closeMenu }) {
  const mobile = Boolean(closeMenu);
  const collapseLabel = mobile ? 'Close workspace menu' : collapsed ? 'Expand sidebar' : 'Collapse sidebar';

  function showSection(item) {
    closeMenu?.();
    if (item.description) openPanel({ title: item.label, description: item.description });
    else onNewCheck();
  }

  return (
    <div className="workspace-sidebar-content">
      <div className="workspace-sidebar-header">
        <a href="/dashboard" className="brand workspace-brand" aria-label="DilutionMap AI dashboard" onClick={closeMenu}>
          <img src="/assets/brand/logo.svg" alt="" />
          <span><em>Dilution</em>Map AI</span>
        </a>
        <button
          className="workspace-icon-button workspace-sidebar-toggle"
          type="button"
          aria-label={collapseLabel}
          aria-expanded={mobile ? undefined : !collapsed}
          aria-controls={mobile ? undefined : 'workspace-nav'}
          onClick={closeMenu || onCollapse}
        >
          <WorkspaceIcon name={mobile ? 'close' : 'panel'} />
        </button>
      </div>
      <nav className="workspace-navigation" id={mobile ? undefined : 'workspace-nav'} aria-label="Workspace navigation">
        {[
          { title: 'Workspace', items: workspaceLinks },
          { title: 'Account & Support', items: accountLinks },
        ].map(group => (
          <div className="workspace-nav-group" key={group.title}>
            <p className="workspace-nav-title">{group.title}</p>
            <ul>
              {group.items.map(item => (
                <li key={item.label}>
                  {item.href ? (
                    <a className="workspace-nav-item" href={item.href} aria-current={item.href === '/dashboard' ? 'page' : undefined}
                      aria-label={item.label} title={collapsed ? item.label : undefined} onClick={closeMenu}>
                      <WorkspaceIcon name={item.icon} />
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <button className="workspace-nav-item" type="button" aria-label={item.label} title={collapsed ? item.label : undefined} onClick={() => showSection(item)}>
                      <WorkspaceIcon name={item.icon} />
                      <span>{item.label}</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="workspace-account">
        <div className="workspace-account-label"><span>Active Workspace</span><strong>PHP</strong></div>
        <div className="workspace-tenant">
          <span className="workspace-initials" title="Metro Distribution">MD</span>
          <div className="workspace-tenant-info"><strong>Metro Distribution</strong><span>Accounts Payable · PHP</span></div>
        </div>
        <div className="workspace-user">
          <button className="workspace-user-profile" type="button" aria-label="My profile, Elena Villanueva" onClick={() => showSection(profile)}>
            <img src="/assets/about/elena.png" alt="" />
            <span className="workspace-user-info"><strong>Elena Villanueva</strong><span>elena.v@metrodistributors.ph</span></span>
          </button>
          <button className="workspace-icon-button workspace-signout" type="button" aria-label="Sign out" title="Sign out"
            onClick={() => { closeMenu?.(); onSignOut(); }}>
            <WorkspaceIcon name="signout" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function WorkspaceShell({ children, onSignOut, onNewCheck, openPanel }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawer = useRef(null);
  const sidebarActions = { onSignOut, onNewCheck, openPanel };

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 741px)');
    function closeOnDesktop(event) {
      if (event.matches) drawer.current.close();
    }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <div className="workspace-layout" data-collapsed={collapsed || undefined}>
      <aside className="workspace-sidebar">
        <WorkspaceSidebar collapsed={collapsed} onCollapse={() => setCollapsed(value => !value)} {...sidebarActions} />
      </aside>
      <div className="workspace-pane">
        <header className="workspace-header">
          <button className="workspace-icon-button workspace-mobile-toggle" type="button" aria-label="Open workspace menu"
            aria-controls="workspace-menu" aria-expanded={mobileOpen} aria-haspopup="dialog"
            onClick={() => { drawer.current.showModal(); setMobileOpen(true); }}>
            <WorkspaceIcon name="menu" />
          </button>
          <div className="workspace-breadcrumb">
            <span>Finance Workspace</span><span aria-hidden="true">/</span><strong>Invoice Check Dashboard</strong>
          </div>
          <button className="workspace-new-check" type="button" onClick={onNewCheck}><WorkspaceIcon name="plus" />New Check</button>
        </header>
        <main className="workspace-main" id="main" tabIndex={-1}>{children}</main>
      </div>
      <dialog
        className="workspace-menu"
        id="workspace-menu"
        aria-label="Workspace menu"
        ref={drawer}
        onClose={() => setMobileOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        <WorkspaceSidebar closeMenu={() => drawer.current.close()} {...sidebarActions} />
      </dialog>
    </div>
  );
}
