import React, { useState } from 'react';
import PageShell from '../../components/PageShell';
import { useRole } from '../../context/RoleContext';
import { tours } from '../../data/cricketData';
import { CheckCircle2, FileText, Download } from 'lucide-react';

export function ToursCalendarPage({ onNavigate }) {
  const { filterTeam, canEdit } = useRole();
  const list = filterTeam(tours.map((t) => ({ ...t, squad: t.team })));

  return (
    <PageShell pageId="tours-calendar" title="Tour Calendar" subtitle="Upcoming and active tours by squad" icon="Calendar" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-auto glass-scroll pb-2">
        {list.map((t) => (
          <div key={t.id} className="glass-card p-4 flex flex-col cursor-pointer hover:border-violet-500/30 transition-colors" onClick={() => onNavigate('tours-detail')}>
            <div className="flex justify-between items-start mb-2">
              <span className={`pill ${t.status === 'Active' ? 'pill-progress' : 'pill-pending'}`}>{t.status}</span>
              <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{t.team}</span>
            </div>
            <h4 className="font-bold text-sm mb-1">{t.name}</h4>
            <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>{t.dates}</p>
            <div className="mt-auto">
              <div className="flex justify-between text-[10px] mb-1">
                <span>Budget used</span>
                <span className="font-bold">{Math.round((t.spent / t.budget) * 100)}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ '--progress-width': `${Math.round((t.spent / t.budget) * 100)}%`, background: '#7c6cf0' }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function ToursDetailPage({ onNavigate }) {
  const { filterTeam, canEdit } = useRole();
  const list = filterTeam(tours.map((t) => ({ ...t, squad: t.team })));
  const [tour] = useState(list[0] || tours[0]);
  const done = tour?.checklist?.filter((c) => c.done).length || 0;
  const total = tour?.checklist?.length || 1;

  return (
    <PageShell pageId="tours-detail" title="Tour Detail" subtitle={tour?.name} icon="Plane" onNavigate={onNavigate} actions={canEdit('tours-detail') && <button type="button" className="btn-primary text-xs">Update checklist</button>}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 min-h-0 overflow-hidden">
        <div className="glass-card lg:col-span-2 flex flex-col min-h-0">
          <div className="panel-header">
            <h3>Tour checklist</h3>
            <span className="text-xs font-bold">{Math.round((done / total) * 100)}% complete</span>
          </div>
          <div className="panel-body glass-scroll space-y-2">
            {tour?.checklist?.map((c, i) => (
              <div key={i} className="checklist-row p-3 rounded-xl" style={{ background: 'var(--bg-elevated)' }}>
                <CheckCircle2 className={`w-5 h-5 ${c.done ? 'text-emerald-400' : 'opacity-25'}`} />
                <span className="text-sm flex-1">{c.item}</span>
                {canEdit('tours-detail') && !c.done && (
                  <button type="button" className="btn-secondary text-[10px] py-1 px-2">Mark done</button>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card p-4 space-y-4">
          <div>
            <p className="text-[10px] uppercase font-bold mb-1" style={{ color: 'var(--text-muted)' }}>Team</p>
            <p className="font-semibold">{tour?.team}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold mb-1" style={{ color: 'var(--text-muted)' }}>Dates</p>
            <p className="text-sm">{tour?.dates}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold mb-1" style={{ color: 'var(--text-muted)' }}>Budget</p>
            <p className="text-sm">MYR {tour?.spent?.toLocaleString()} / {tour?.budget?.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export function ToursDocsPage({ onNavigate }) {
  const tour = tours[0];

  return (
    <PageShell pageId="tours-docs" title="Tour Documentation" subtitle="Authorisation letters, insurance, squad lists" icon="FileText" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 glass-scroll space-y-2 overflow-auto">
        {tour?.docs?.map((doc, i) => (
          <div key={i} className="glass-card p-4 flex items-center justify-between row-hover">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5" style={{ color: 'var(--accent)' }} />
              <span className="text-sm font-medium">{doc}</span>
            </div>
            <button type="button" className="btn-secondary text-xs flex items-center gap-1"><Download className="w-3 h-3" /> Download</button>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
