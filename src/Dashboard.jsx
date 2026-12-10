import React, { useState } from 'react';
import './dashboard.css';

const batches = [
  {
    month: 'Nov', name: 'Q4 MetroBuild Hardware Shipment', vendor: 'MetroBuild Hardware Supply',
    invoice: 'INV-001', order: 'PO-8842', amount: 100000, deduction: 8000, documents: 4,
    status: 'Needs review', issue: 'Damaged Products', severity: 'High',
    notes: 'The delivery receipt marks 8 units as damaged at ₱1,000 per unit.',
  },
  {
    month: 'Nov', name: 'Cold-Chain Warehouse Receiving #14', vendor: 'Pacific Agri-Cold Logistics',
    invoice: 'INV-014', order: 'PO-8904', amount: 27000, deduction: 1350, documents: 4,
    status: 'Needs review', issue: 'Missing Items', severity: 'Medium',
    notes: 'Three crates were short-shipped against the purchase order.',
  },
  {
    month: 'Nov', name: 'Fasteners Bulk Replenishment', vendor: 'Luzon Steel & Fasteners Corp',
    invoice: 'INV-009', order: 'PO-8871', amount: 44000, deduction: 2200, documents: 4,
    status: 'Disputed', issue: 'Payment Difference', severity: 'Medium',
    notes: 'The remittance records a short payment of ₱2,200.',
  },
  {
    month: 'Nov', name: 'Visayas Medical Gauze & Sterile Lot', vendor: 'Visayas Medical Distributors',
    invoice: 'INV-882', order: 'PO-8710', amount: 64500, deduction: 0, documents: 3,
    status: 'Verified', notes: 'The purchase order, delivery receipt, and invoice agree.',
  },
  {
    month: 'Oct', name: 'Warehouse Equipment Order', vendor: 'MetroBuild Hardware Supply',
    invoice: 'INV-980', order: 'PO-8680', amount: 248100, deduction: 16700, documents: 4,
    status: 'Needs review', issue: 'Payment Difference', severity: 'Medium',
    notes: 'The recorded payment differs from the billed amount.',
  },
  {
    month: 'Sep', name: 'Regional Warehouse Restock', vendor: 'Luzon Steel & Fasteners Corp',
    invoice: 'INV-949', order: 'PO-8640', amount: 195000, deduction: 9300, documents: 4,
    status: 'Needs review', issue: 'Missing Items', severity: 'Medium',
    notes: 'Received quantities were below the amounts on the invoice.',
  },
  {
    month: 'Aug', name: 'Seasonal Cold-Chain Shipment', vendor: 'Pacific Agri-Cold Logistics',
    invoice: 'INV-914', order: 'PO-8612', amount: 214500, deduction: 14200, documents: 4,
    status: 'Disputed', issue: 'Damaged Products', severity: 'High',
    notes: 'The shipment inspection identified damaged inventory.',
  },
];

const periods = [
  { value: 'Nov', label: 'This month (Nov 2026)' },
  { value: 'Oct', label: 'Last month (Oct 2026)' },
  { value: 'all', label: 'Aug–Nov 2026' },
];

const statusClass = { 'Needs review': 'needs-review', Disputed: 'disputed', Verified: 'verified' };
const peso = amount => '₱' + amount.toLocaleString('en-US');
const total = (records, field) => records.reduce((sum, record) => sum + record[field], 0);
const monthlyTotals = ['Aug', 'Sep', 'Oct', 'Nov'].map(month => {
  const records = batches.filter(record => record.month === month);
  return { month, amount: total(records, 'amount'), deduction: total(records, 'deduction') };
});

function ActionIcon({ check = false }) {
  return check ? <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 1.75h5L13 5.5v7.75c0 .55-.45 1-1 1H4c-.55 0-1-.45-1-1V2.75c0-.55.45-1 1-1Z" />
    <path d="M9 1.75V5.5h4M8 7.5v4.25m-2.125-2.125h4.25" />
  </svg> : <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.25 5V2.25H5m6 0h2.75V5m0 6v2.75H11m-6 0H2.25V11M5 6h6M5 8h6m-5 2h4" />
  </svg>;
}

function DashboardMetrics({ records, issues, billed, deductions }) {
  const metrics = [
    ['Documents processed', total(records, 'documents'), 'Scanned files across ' + records.length + ' batches'],
    ['Billed amount', peso(billed), 'Unique invoices (PHP)'],
    ['Open issues', issues, 'Issues needing review', 'attention'],
    ['Possible deductions', peso(deductions), 'Estimated amount (pending approval)', 'deduction'],
  ];

  return (
    <dl className="dashboard-metrics" aria-label="Invoice check metrics" aria-live="polite">
      {metrics.map(([label, value, description, tone]) => (
        <div className="dashboard-card dashboard-metric" key={label}>
          <dt>{label}</dt>
          <dd className={tone ? 'dashboard-value ' + tone : 'dashboard-value'}>{value}</dd>
          <dd className="dashboard-muted dashboard-metric-caption">{description}</dd>
        </div>
      ))}
    </dl>
  );
}

function MonthlyChart({ onTestPayouts }) {
  return (
    <section className="dashboard-card dashboard-report dashboard-chart" aria-labelledby="dashboard-chart-title">
      <div className="dashboard-panel-heading">
        <div>
          <h2 id="dashboard-chart-title">Monthly Billed Amount vs. Possible Deductions (₱)</h2>
          <p className="dashboard-muted">Side-by-side comparison of billed invoices and estimated deductions</p>
        </div>
        <button className="dashboard-text-action" onClick={onTestPayouts}>Test payouts</button>
      </div>
      <figure aria-label="Monthly billed amounts and possible deductions shown on separate scales">
        <ul className="dashboard-chart-months">
          {monthlyTotals.map(({ month, amount, deduction }) => (
            <li key={month} aria-label={month + ': ' + peso(amount) + ' billed and ' + peso(deduction) + ' in possible deductions'}>
              <div className="dashboard-chart-bars" aria-hidden="true">
                <span className="dashboard-billed-bar" style={{ height: amount / 1835 }} title={peso(amount) + ' billed'} />
                <span className="dashboard-deduction-bar" style={{ height: deduction / 520 }} title={peso(deduction) + ' in possible deductions'} />
              </div>
              <span aria-hidden="true">{month}</span>
            </li>
          ))}
        </ul>
        <figcaption className="dashboard-chart-legend">
          <span><i className="dashboard-billed-bar" aria-hidden="true" /> Billed amount (₱)</span>
          <span><i className="dashboard-deduction-bar" aria-hidden="true" /> Possible deductions (₱)</span>
        </figcaption>
      </figure>
    </section>
  );
}

function PendingReviews({ records, onReview, onInspectFields }) {
  return (
    <section className="dashboard-card dashboard-report" aria-labelledby="dashboard-review-title">
      <div className="dashboard-panel-heading">
        <div>
          <h2 id="dashboard-review-title">Pending human review</h2>
          <p className="dashboard-muted">Mismatches and handwritten notes awaiting approval</p>
        </div>
        <span className="dashboard-awaiting">{records.length} awaiting</span>
      </div>
      <ul className="dashboard-review-list">
        {records.map(record => (
          <li key={record.invoice}>
            <div className="dashboard-review-copy">
              <strong title={record.name + ' · ' + record.vendor}>{record.name} · {record.vendor}</strong>
              <p className="dashboard-muted">{record.issue} · {record.severity} severity</p>
            </div>
            <span className="dashboard-amount deduction">-{peso(record.deduction)}</span>
            <button className="dashboard-review-button" onClick={() => onReview(record)} aria-label={'Review ' + record.name}>Review</button>
          </li>
        ))}
      </ul>
      <button className="button secondary dashboard-inspect-fields" onClick={onInspectFields}>Inspect scanned document fields</button>
    </section>
  );
}

function RecentBatches({ records, onInspect, onViewHistory }) {
  return (
    <section className="dashboard-card dashboard-recent" id="recent-batches" aria-labelledby="dashboard-recent-title">
      <div className="dashboard-recent-header dashboard-panel-heading">
        <h2 id="dashboard-recent-title">Recent batch checks</h2>
        <button className="dashboard-text-action" onClick={onViewHistory}>View history</button>
      </div>
      <div className="dashboard-table-scroll" role="region" aria-label="Recent checks table" tabIndex="0">
        <table className="dashboard-table">
          <colgroup><col /><col /><col /><col /><col /><col /></colgroup>
          <thead>
            <tr>
              <th scope="col">Batch / Vendor</th>
              <th scope="col">References</th>
              <th scope="col">Billed amount</th>
              <th scope="col">Possible deduction</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map(record => (
              <tr key={record.invoice}>
                <th scope="row"><strong>{record.name}</strong><small className="dashboard-muted">{record.vendor}</small></th>
                <td className="dashboard-reference">{record.invoice} · {record.order}</td>
                <td className="dashboard-amount">{peso(record.amount)}</td>
                <td className={'dashboard-amount ' + (record.deduction ? 'deduction' : 'dashboard-muted')}>
                  {record.deduction ? '-' : ''}{peso(record.deduction)}
                </td>
                <td><span className={'dashboard-status ' + statusClass[record.status]}>{record.status}</span></td>
                <td><button className="dashboard-text-action" onClick={() => onInspect(record)} aria-label={'Inspect ' + record.name}>Inspect</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Dashboard({ openPanel, onNewCheck }) {
  const [period, setPeriod] = useState('Nov');
  const records = period === 'all' ? batches : batches.filter(record => record.month === period);
  const issues = records.filter(record => record.issue);
  const billed = total(records, 'amount');
  const deductions = total(records, 'deduction');

  function inspectBatch(record) {
    openPanel({
      title: record.name,
      description: [
        record.vendor + ' · ' + record.invoice + ' · ' + record.order,
        record.notes,
        'Billed amount ' + peso(record.amount) + ' · Possible deduction ' + peso(record.deduction),
        'Status · ' + record.status,
      ].join('\n\n'),
    });
  }

  function testPayouts() {
    openPanel({
      title: 'Test payouts',
      description: [
        'Billed amount ' + peso(billed),
        'Possible deductions ' + peso(deductions),
        'Estimated payout ' + peso(billed - deductions),
        'Sample estimate based on applying all potential deductions in this period.',
      ].join('\n\n'),
    });
  }

  function viewHistory() {
    openPanel({
      title: 'Batch check history',
      description: records.map(record => record.month + ' 2026 · ' + record.invoice + '\n' + record.name + ' · ' + record.status).join('\n\n'),
    });
  }

  const inspectFields = () => openPanel('scan');
  return (
    <div className="workspace-dashboard">
      <header className="dashboard-intro">
        <div>
          <p className="dashboard-workspace-name">Workspace: Metro Distribution</p>
          <h1 id="dashboard-heading">Invoice Check Dashboard</h1>
        </div>
        <div className="dashboard-toolbar">
          <div className="dashboard-period">
            <select aria-label="Reporting period" value={period} onChange={event => setPeriod(event.target.value)}>
              {periods.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <button className="button secondary" onClick={inspectFields}><ActionIcon /> Quick Scan</button>
          <button className="button primary" onClick={onNewCheck}><ActionIcon check /> New Check</button>
        </div>
      </header>
      <DashboardMetrics records={records} issues={issues.length} billed={billed} deductions={deductions} />
      <div className="dashboard-reports">
        <MonthlyChart onTestPayouts={testPayouts} />
        <PendingReviews records={issues} onReview={inspectBatch} onInspectFields={inspectFields} />
      </div>
      <RecentBatches records={records} onInspect={inspectBatch} onViewHistory={viewHistory} />
    </div>
  );
}
