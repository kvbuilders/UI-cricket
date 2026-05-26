import React, { useState } from 'react';
import { ArrowLeft, ClipboardList, Link2 } from 'lucide-react';
import { actionItems } from '../data/mockData';

const urgencyPill = (u) => {
  if (u === 'Urgent') return 'pill pill-urgent';
  if (u === 'This Week') return 'pill pill-this-week';
  return 'pill pill-scheduled';
};

const urgencyOrder = { 'Urgent': 0, 'This Week': 1, 'Scheduled': 2 };
const urgencyColor = { 'Urgent': '#ff6b6b', 'This Week': '#ffb547', 'Scheduled': '#a78bfa' };
const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

const ActionItemsPage = ({ onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const sorted = [...actionItems].sort((a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency]);
  const filtered = filter === 'All' ? sorted : sorted.filter(i => i.urgency === filter);

  const urgent = actionItems.filter(i => i.urgency === 'Urgent').length;
  const thisWeek = actionItems.filter(i => i.urgency === 'This Week').length;
  const scheduled = actionItems.filter(i => i.urgency === 'Scheduled').length;

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 overflow-hidden page-enter">
      <header className="flex items-center justify-between shrink-0 mb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('dashboard')} className="back-btn"><ArrowLeft className="w-4 h-4" /> Back</button>
          <div>
            <h2 className="page-title flex items-center gap-2"><ClipboardList className="w-5 h-5" style={{ color: '#ff6b9d' }} /> Open Action Items</h2>
            <p className="page-subtitle">{actionItems.length} tasks tied to upcoming events</p>
          </div>
        </div>

        <div className="flex gap-3 items-center">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(255,107,107,0.08)' }}>
            <span className="text-[11px] font-semibold" style={{ color: '#ff6b6b' }}>{urgent} Urgent</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(255,181,71,0.08)' }}>
            <span className="text-[11px] font-semibold" style={{ color: '#ffb547' }}>{thisWeek} This Week</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(167,139,250,0.08)' }}>
            <span className="text-[11px] font-semibold" style={{ color: '#a78bfa' }}>{scheduled} Scheduled</span>
          </div>
        </div>
      </header>

      {/* Filter tabs */}
      <div className="flex gap-1.5 mb-4 shrink-0">
        {['All', 'Urgent', 'This Week', 'Scheduled'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all border ${filter === f ? 'text-white' : 'border-transparent'}`} style={filter === f ? { background: 'rgba(124,108,240,0.15)', color: 'var(--accent-light)', borderColor: 'rgba(124,108,240,0.3)' } : { color: 'var(--text-muted)' }}>
            {f}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 glass-scroll overflow-y-auto">
        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="glass-card p-5 flex items-start gap-4">
              <div className="w-2.5 h-2.5 rounded-full mt-1 shrink-0" style={{ background: urgencyColor[item.urgency], boxShadow: item.urgency === 'Urgent' ? `0 0 10px ${urgencyColor[item.urgency]}80` : 'none' }} />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{item.task}</h3>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1">
                    <Link2 className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                    <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{item.linkedEvent}</span>
                  </div>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Due: {formatDate(item.dueDate)}</span>
                </div>
              </div>
              <span className={urgencyPill(item.urgency)}>{item.urgency}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActionItemsPage;
