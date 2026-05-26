import React from 'react';
import { ArrowLeft, Wallet } from 'lucide-react';
import { budgetData } from '../data/mockData';

const formatMYR = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
};

const getColor = (pct) => pct > 100 ? '#ef4444' : pct >= 80 ? '#ff6b6b' : pct >= 60 ? '#ffb547' : '#00d68f';

const BudgetPage = ({ onNavigate }) => {
  const totalBudget = budgetData.reduce((s, b) => s + b.total, 0);
  const totalSpent = budgetData.reduce((s, b) => s + b.spent, 0);
  const overallPct = Math.round((totalSpent / totalBudget) * 100);

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 overflow-hidden page-enter">
      <header className="flex items-center justify-between shrink-0 mb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('dashboard')} className="back-btn"><ArrowLeft className="w-4 h-4" /> Back</button>
          <div>
            <h2 className="page-title flex items-center gap-2"><Wallet className="w-5 h-5" style={{ color: '#ffb547' }} /> Budget Tracker</h2>
            <p className="page-subtitle">Financial allocation and spend tracking in MYR</p>
          </div>
        </div>
      </header>

      {/* Summary row */}
      <div className="grid grid-cols-3 gap-3 shrink-0 mb-5">
        {[
          { label: 'Total Budget', value: `MYR ${formatMYR(totalBudget)}`, color: '#5b8af5' },
          { label: 'Total Spent', value: `MYR ${formatMYR(totalSpent)}`, color: overallPct > 80 ? '#ff6b6b' : '#ffb547' },
          { label: 'Utilisation', value: `${overallPct}%`, color: getColor(overallPct) },
        ].map((s, i) => (
          <div key={i} className="glass-card p-4 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            <p className="text-xl font-extrabold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex-1 min-h-0 glass-scroll overflow-y-auto">
        <div className="space-y-4">
          {budgetData.map((item, idx) => {
            const pct = Math.round((item.spent / item.total) * 100);
            const color = getColor(pct);
            const isOver = pct > 100;

            return (
              <div key={idx} className="glass-card p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: color + '18' }}>
                      <Wallet className="w-4 h-4" style={{ color }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{item.name}</h3>
                      <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        MYR {formatMYR(item.spent)} of {formatMYR(item.total)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-extrabold" style={{ color }}>{pct}%</span>
                    {isOver && <p className="text-[10px] font-bold" style={{ color: '#ef4444' }}>⚠ Over Budget</p>}
                  </div>
                </div>
                <div className="progress-track h-3 rounded-lg">
                  <div className="progress-fill h-full rounded-lg" style={{ '--progress-width': `${Math.min(pct, 100)}%`, background: `linear-gradient(90deg, ${color}aa, ${color})`, animationDelay: `${idx * 0.1 + 0.2}s` }} />
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>MYR 0</span>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>MYR {formatMYR(item.total)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BudgetPage;
