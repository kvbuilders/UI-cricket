import React from 'react';
import PageShell from '../../components/PageShell';
import { useRole } from '../../context/RoleContext';
import { fixtures, venueChecklists, officials } from '../../data/cricketData';
import { Phone, Clock } from 'lucide-react';

export function MatchSchedulePage({ onNavigate }) {
  const { filterTeam, canEdit } = useRole();
  const list = filterTeam(fixtures.map((f) => ({ ...f, squad: f.team })));

  return (
    <PageShell pageId="mo-schedule" title="Match Schedule" subtitle="Fixtures and team sheet status" icon="Calendar" onNavigate={onNavigate} actions={canEdit('mo-schedule') && <button type="button" className="btn-primary text-xs">Submit team sheet</button>}>
      <div className="flex-1 min-h-0 overflow-auto glass-scroll space-y-3">
        {list.map((f) => (
          <div key={f.id} className="glass-card p-4">
            <div className="flex flex-wrap justify-between gap-2 mb-2">
              <div>
                <p className="font-bold">{f.match}</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{f.date} · {f.venue}</p>
              </div>
              <span className="pill pill-noc">{f.type}</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span>{f.team}</span>
              <span>Readiness: <strong style={{ color: f.readiness > 80 ? '#00d68f' : '#ffb547' }}>{f.readiness}%</strong></span>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function VenueChecklistPage({ onNavigate }) {
  const { canEdit } = useRole();
  const venue = venueChecklists[0];

  return (
    <PageShell pageId="mo-venue" title="Venue Checklist" subtitle="Match-day venue readiness" icon="MapPin" onNavigate={onNavigate}>
      <div className="glass-card flex-1 p-5 min-h-0 overflow-auto glass-scroll">
        <h4 className="font-bold mb-1">{venue?.match}</h4>
        <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>{venue?.date}</p>
        <div className="space-y-3">
          {venue?.items?.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl row-hover" style={{ background: 'var(--bg-elevated)' }}>
              <span className="text-sm">{item.task}</span>
              <span className={`pill ${item.status === 'Done' ? 'pill-done' : item.status === 'In Progress' ? 'pill-progress' : 'pill-pending'}`}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

export function OfficialsPage({ onNavigate }) {
  return (
    <PageShell pageId="mo-officials" title="Match Officials" subtitle="Umpires and match referee contacts" icon="UserCheck" onNavigate={onNavigate}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-0 overflow-auto glass-scroll pb-2">
        {officials.map((o, i) => (
          <div key={i} className="glass-card p-4">
            <p className="font-bold text-sm">{o.name}</p>
            <p className="text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>{o.role} · {o.match}</p>
            <a href={`tel:${o.phone}`} className="btn-primary text-xs inline-flex items-center gap-2 w-full justify-center">
              <Phone className="w-3.5 h-3.5" /> {o.phone}
            </a>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function PostMatchPage({ onNavigate }) {
  const { canEdit } = useRole();

  return (
    <PageShell pageId="mo-postmatch" title="Post-Match Report" subtitle="Incident and operations debrief" icon="ClipboardList" onNavigate={onNavigate} actions={canEdit('mo-postmatch') && <button type="button" className="btn-primary text-xs">New report</button>}>
      <div className="glass-card flex-1 p-5 max-w-2xl">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="form-label">Match</label>
            <select className="form-input"><option>Malaysia vs Singapore — 18 May 2026</option></select>
          </div>
          <div>
            <label className="form-label">Overall rating</label>
            <select className="form-input"><option>Smooth — no issues</option><option>Minor issues logged</option><option>Major incident</option></select>
          </div>
          <div>
            <label className="form-label">Incident notes</label>
            <textarea className="form-input min-h-[100px]" placeholder="Pitch delay, security, crowd..." />
          </div>
          <button type="submit" className="btn-primary">Submit report</button>
        </form>
      </div>
    </PageShell>
  );
}
