import React from 'react';
import PageShell from '../../components/PageShell';
import { useRole } from '../../context/RoleContext';
import { stakeholders, complianceItems } from '../../data/cricketData';
import { Download, FileText } from 'lucide-react';

export function StakeholderDirectoryPage({ onNavigate }) {
  return (
    <PageShell pageId="stk-directory" title="Stakeholder Directory" subtitle="ICC, ACC, visiting boards, sponsors" icon="Building2" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-3 overflow-auto glass-scroll pb-2">
        {stakeholders.map((s, i) => (
          <div key={i} className="glass-card p-4">
            <div className="flex justify-between mb-2">
              <p className="font-bold">{s.org}</p>
              <span className="pill pill-noc">{s.type}</span>
            </div>
            <p className="text-sm">{s.contact}</p>
            <a href={`mailto:${s.email}`} className="text-xs mt-2 inline-block" style={{ color: 'var(--accent)' }}>{s.email}</a>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function CompliancePage({ onNavigate }) {
  return (
    <PageShell pageId="stk-compliance" title="Compliance" subtitle="Regulatory deadlines and acquisition status" icon="ShieldCheck" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 overflow-auto glass-scroll">
        <table className="data-table">
          <thead><tr><th>Item</th><th>Due</th><th>Status</th><th>Owner</th></tr></thead>
          <tbody>
            {complianceItems.map((c, i) => (
              <tr key={i}>
                <td className="font-semibold">{c.item}</td>
                <td>{c.due}</td>
                <td><span className={`pill ${c.status === 'Acquired' ? 'pill-done' : 'pill-progress'}`}>{c.status}</span></td>
                <td>{c.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}

export function ReportsPage({ onNavigate }) {
  const { roleId } = useRole();
  const reports = [
    { name: 'Monthly Executive Summary', type: 'Executive', page: 'dashboard' },
    { name: 'Tour Operations Report — Thailand', type: 'Operations', page: 'tours-detail' },
    { name: 'Finance Summary Q2', type: 'Finance', page: 'fin-tour-budget', roles: ['ceo', 'finance', 'head_ops'] },
    { name: 'Compliance Status Report', type: 'Compliance', page: 'stk-compliance' },
  ].filter((r) => !r.roles || r.roles.includes(roleId));

  return (
    <PageShell pageId="stk-reports" title="Reports" subtitle="Exportable board and management reports" icon="FileText" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 glass-scroll space-y-2 overflow-auto">
        {reports.map((r, i) => (
          <div key={i} className="glass-card p-4 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm">{r.name}</p>
              <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{r.type}</p>
            </div>
            <button type="button" className="btn-primary text-xs flex items-center gap-1"><Download className="w-3 h-3" /> PDF</button>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
