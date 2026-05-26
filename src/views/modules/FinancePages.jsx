import React from 'react';
import PageShell from '../../components/PageShell';
import { useRole } from '../../context/RoleContext';
import { getPageAccess } from '../../config/rbac';
import { budgetLines, matchFees, vendors, tours } from '../../data/cricketData';
import { Download } from 'lucide-react';

const formatMYR = (n) => `MYR ${n?.toLocaleString()}`;

export function TourBudgetPage({ onNavigate }) {
  const { roleId } = useRole();
  const summary = getPageAccess(roleId, 'fin-tour-budget') === 'summary';

  return (
    <PageShell pageId="fin-tour-budget" title="Tour Budget" subtitle={summary ? 'Executive summary view' : 'Full budget allocation by tour'} icon="Wallet" onNavigate={onNavigate} actions={<button type="button" className="btn-secondary text-xs flex items-center gap-1"><Download className="w-3 h-3" /> Excel</button>}>
      <div className="flex-1 min-h-0 overflow-auto glass-scroll">
        <table className="data-table">
          <thead><tr><th>Tour</th><th>Category</th><th>Planned</th>{!summary && <th>Actual</th>}<th>Utilisation</th></tr></thead>
          <tbody>
            {budgetLines.map((b, i) => {
              const pct = Math.round((b.actual / b.planned) * 100);
              return (
                <tr key={i}>
                  <td className="font-semibold">{b.tour}</td>
                  <td>{b.category}</td>
                  <td>{formatMYR(b.planned)}</td>
                  {!summary && <td>{formatMYR(b.actual)}</td>}
                  <td><span className={pct > 90 ? 'text-rose-400 font-bold' : 'font-bold'}>{pct}%</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}

export function BudgetActualsPage({ onNavigate }) {
  const grouped = tours.map((t) => ({
    name: t.name,
    planned: t.budget,
    actual: t.spent,
    pct: Math.round((t.spent / t.budget) * 100),
  }));

  return (
    <PageShell pageId="fin-actuals" title="Budget vs Actuals" subtitle="Variance tracking by tour" icon="BarChart3" onNavigate={onNavigate} actions={<button type="button" className="btn-secondary text-xs flex items-center gap-1"><Download className="w-3 h-3" /> Excel</button>}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0 mb-4">
        {grouped.map((g) => (
          <div key={g.name} className="glass-card p-4">
            <p className="text-xs font-bold truncate mb-2">{g.name}</p>
            <p className="text-2xl font-extrabold">{g.pct}%</p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>{formatMYR(g.actual)} of {formatMYR(g.planned)}</p>
          </div>
        ))}
      </div>
      <div className="glass-card flex-1 p-4 glass-scroll overflow-auto space-y-4">
        {grouped.map((g) => (
          <div key={g.name}>
            <div className="flex justify-between text-xs mb-1"><span>{g.name}</span><span>{g.pct}%</span></div>
            <div className="progress-track"><div className="progress-fill" style={{ '--progress-width': `${g.pct}%`, background: g.pct > 85 ? '#ff6b6b' : '#7c6cf0' }} /></div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function MatchFeesPage({ onNavigate }) {
  const { canEdit } = useRole();

  return (
    <PageShell pageId="fin-match-fees" title="Match Fees" subtitle="Per-match fee triggers and approval workflow" icon="Receipt" onNavigate={onNavigate} actions={canEdit('fin-match-fees') && <button type="button" className="btn-primary text-xs">Approve batch</button>}>
      <div className="flex-1 min-h-0 overflow-auto glass-scroll">
        <table className="data-table">
          <thead><tr><th>Match</th><th>Date</th><th>Players</th><th>Total</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {matchFees.map((m, i) => (
              <tr key={i}>
                <td className="font-semibold">{m.match}</td>
                <td>{m.date}</td>
                <td>{m.players}</td>
                <td>{formatMYR(m.total)}</td>
                <td><span className={`pill ${m.status.includes('Pending') ? 'pill-pending' : 'pill-progress'}`}>{m.status}</span></td>
                <td>{canEdit('fin-match-fees') && <button type="button" className="btn-secondary text-[10px] py-1">Review</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}

export function VendorsPage({ onNavigate }) {
  const { canEdit } = useRole();

  return (
    <PageShell pageId="fin-vendors" title="Vendors & Payments" subtitle="Approval queue with audit trail" icon="Building" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 overflow-auto glass-scroll space-y-3">
        {vendors.map((v, i) => (
          <div key={i} className="glass-card p-4">
            <div className="flex flex-wrap justify-between gap-2 mb-2">
              <div>
                <p className="font-bold text-sm">{v.vendor}</p>
                <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Requested by {v.requestedBy} · {v.tour}</p>
              </div>
              <span className={`pill ${v.status === 'Processed' ? 'pill-done' : v.status === 'Overdue' ? 'pill-urgent' : 'pill-pending'}`}>{v.status}</span>
            </div>
            <p className="text-lg font-extrabold">{formatMYR(v.amount)}</p>
            {canEdit('fin-vendors') && v.status === 'Pending' && (
              <div className="flex gap-2 mt-3">
                <button type="button" className="btn-primary text-xs flex-1">Approve</button>
                <button type="button" className="btn-secondary text-xs flex-1">Flag</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </PageShell>
  );
}
