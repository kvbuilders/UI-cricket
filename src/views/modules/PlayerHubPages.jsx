import React, { useState } from 'react';
import PageShell from '../../components/PageShell';
import { useRole } from '../../context/RoleContext';
import { players, injuries, nocRequests, welfarePayments } from '../../data/cricketData';
import { Users, User, Calendar, HeartPulse, FileText, Shield, HeartHandshake, Search } from 'lucide-react';

const statusPill = (s) => {
  if (s === 'Available') return 'pill pill-available';
  if (s === 'Injured') return 'pill pill-urgent';
  return 'pill pill-noc';
};

const exportBtn = (canEdit) => canEdit && (
  <button type="button" className="btn-secondary text-xs">Export</button>
);

export function SquadOverviewPage({ onNavigate }) {
  const { filterTeam, canEdit, pageId = 'ph-squad' } = useRole();
  const list = filterTeam(players);
  const editable = canEdit('ph-squad');

  return (
    <PageShell pageId="ph-squad" title="Squad Overview" subtitle="Roster status across selected squads" icon="Users" onNavigate={onNavigate} actions={exportBtn(editable)}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 shrink-0 mb-4">
        {['Available', 'Injured', 'NOC Pending', 'League NOC'].map((label) => {
          const count = list.filter((p) => p.status === label || (label === 'League NOC' && p.status === 'League NOC')).length;
          return (
            <div key={label} className="glass-card p-3 text-center">
              <p className="text-xl font-bold">{count}</p>
              <p className="text-[10px] uppercase font-semibold" style={{ color: 'var(--text-muted)' }}>{label}</p>
            </div>
          );
        })}
      </div>
      <div className="glass-card flex-1 min-h-0 flex flex-col">
        <div className="panel-header"><h3>Players ({list.length})</h3></div>
        <div className="flex-1 overflow-auto glass-scroll">
          <table className="data-table">
            <thead>
              <tr><th>Player</th><th>Squad</th><th>Role</th><th>Status</th><th>Age</th></tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id} className="row-hover cursor-pointer" onClick={() => onNavigate('ph-profile')}>
                  <td className="font-semibold">{p.name}</td>
                  <td>{p.squad}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{p.role}</td>
                  <td><span className={statusPill(p.status)}>{p.status}</span></td>
                  <td>{p.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageShell>
  );
}

export function PlayerProfilePage({ onNavigate }) {
  const { filterTeam, getAccess, roleId } = useRole();
  const [selected, setSelected] = useState(filterTeam(players)[0]?.id);
  const list = filterTeam(players);
  const p = list.find((x) => x.id === selected) || list[0];
  const access = getAccess('ph-profile');

  const showContract = access === 'full' || access === 'read' || (access === 'partial' && roleId === 'finance');
  const showTravel = access === 'full' || access === 'partial' && roleId === 'logistics_events';
  const showFitness = access === 'full' || access === 'partial' || access === 'read';

  return (
    <PageShell pageId="ph-profile" title="Player Profiles" subtitle="Field visibility depends on your role" icon="User" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-4">
        <div className="glass-card w-full md:w-56 shrink-0 flex flex-col max-h-48 md:max-h-none">
          <div className="p-3 border-b" style={{ borderColor: 'var(--glass-border)' }}>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input className="w-full pl-8 py-1.5 text-xs rounded-lg" placeholder="Search..." style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }} />
            </div>
          </div>
          <div className="flex-1 overflow-auto glass-scroll p-2 space-y-1">
            {list.map((pl) => (
              <button key={pl.id} type="button" className={`player-select-btn ${selected === pl.id ? 'active' : ''}`} onClick={() => setSelected(pl.id)}>
                <span className="font-semibold text-xs">{pl.name}</span>
                <span className={statusPill(pl.status)}>{pl.status}</span>
              </button>
            ))}
          </div>
        </div>
        {p && (
          <div className="glass-card flex-1 p-5 glass-scroll overflow-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{p.role} · {p.squad}</p>
              </div>
              <span className={statusPill(p.status)}>{p.status}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ProfileSection title="General" visible>
                <Field label="Age" value={p.age} />
                <Field label="Squad" value={p.squad} />
              </ProfileSection>
              {showFitness && (
                <ProfileSection title="Fitness" visible>
                  <Field label="Injury" value={p.injury || 'None'} alert={!!p.injury} />
                </ProfileSection>
              )}
              {showTravel && (
                <ProfileSection title="Travel documents" visible>
                  <Field label="Passport expiry" value={p.passportExpiry} alert={p.passportExpiry?.startsWith('2026-08')} />
                  <Field label="Visa" value={p.visa} />
                  <Field label="Flight" value={p.flight} />
                  <Field label="Hotel" value={p.hotel} />
                  <Field label="Dietary" value={p.diet} />
                </ProfileSection>
              )}
              {showContract && (
                <ProfileSection title="Contract & fees" visible>
                  <Field label="Annual contract" value={`MYR ${p.contractValue?.toLocaleString()}`} />
                  <Field label="Match fee" value={`MYR ${p.matchFee?.toLocaleString()}`} />
                </ProfileSection>
              )}
              {!showContract && !showTravel && (
                <p className="text-xs col-span-2 p-3 rounded-lg" style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}>
                  Additional fields hidden for your role. Contact Head of Ops for access.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
}

function ProfileSection({ title, children, visible }) {
  if (!visible) return null;
  return (
    <div className="p-4 rounded-xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)' }}>
      <h4 className="text-xs font-bold uppercase mb-3" style={{ color: 'var(--text-muted)' }}>{title}</h4>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Field({ label, value, alert }) {
  return (
    <div className="flex justify-between text-xs gap-2">
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span className={`font-semibold text-right ${alert ? 'text-rose-400' : ''}`}>{value}</span>
    </div>
  );
}

export function AvailabilityPage({ onNavigate }) {
  const { filterTeam, canEdit } = useRole();
  const list = filterTeam(players);
  const weeks = ['W1 May', 'W2 May', 'W3 May', 'W4 May'];

  return (
    <PageShell pageId="ph-availability" title="Availability Tracker" subtitle="Weekly squad availability calendar" icon="Calendar" onNavigate={onNavigate}>
      <div className="glass-card flex-1 min-h-0 overflow-auto glass-scroll">
        <table className="data-table availability-grid">
          <thead>
            <tr><th className="sticky-col">Player</th>{weeks.map((w) => <th key={w}>{w}</th>)}</tr>
          </thead>
          <tbody>
            {list.map((p, ri) => (
              <tr key={p.id}>
                <td className="sticky-col font-semibold text-xs">{p.name}</td>
                {weeks.map((w, wi) => {
                  const cell = p.status === 'Available' ? 'avail' : p.status === 'Injured' ? 'injured' : 'noc';
                  return (
                    <td key={w}>
                      <div className={`avail-cell ${cell} ${canEdit('ph-availability') ? 'editable' : ''}`} title={canEdit('ph-availability') ? 'Click to toggle (demo)' : ''}>
                        {cell === 'avail' ? '✓' : cell === 'injured' ? '✗' : '~'}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}

export function FitnessPage({ onNavigate }) {
  const { filterTeam, canEdit } = useRole();
  const list = filterTeam(injuries);

  return (
    <PageShell pageId="ph-fitness" title="Fitness & Injury Log" subtitle="Injury records and return-to-play timelines" icon="HeartPulse" onNavigate={onNavigate} actions={canEdit('ph-fitness') && <button type="button" className="btn-primary text-xs">+ Log injury</button>}>
      <div className="flex-1 min-h-0 glass-scroll space-y-4 overflow-auto">
        {list.map((inj, i) => (
          <div key={i} className="glass-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h4 className="font-bold text-sm">{inj.player}</h4>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{inj.squad} · {inj.type}</p>
              </div>
              <span className="pill pill-urgent">{inj.severity}</span>
              <span className="text-xs">Return: <strong>{inj.returnDate}</strong></span>
            </div>
            <div className="rtp-timeline">
              {inj.timeline.map((step, si) => (
                <div key={si} className="rtp-step">
                  <div className="rtp-dot" />
                  <span className="text-[10px]">{step}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        {list.length === 0 && <p className="text-sm text-center py-8" style={{ color: 'var(--text-muted)' }}>No active injuries for selected squad.</p>}
      </div>
    </PageShell>
  );
}

export function ContractsPage({ onNavigate }) {
  const { filterTeam } = useRole();
  const list = filterTeam(players);

  return (
    <PageShell pageId="ph-contracts" title="Contracts" subtitle="Central contracts and expiry tracking" icon="FileText" onNavigate={onNavigate}>
      <div className="glass-card flex-1 min-h-0 overflow-auto glass-scroll">
        <table className="data-table">
          <thead><tr><th>Player</th><th>Squad</th><th>Annual (MYR)</th><th>Match fee</th><th>Expiry</th></tr></thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td className="font-semibold">{p.name}</td>
                <td>{p.squad}</td>
                <td>{p.contractValue?.toLocaleString()}</td>
                <td>{p.matchFee?.toLocaleString()}</td>
                <td><span className={p.passportExpiry?.includes('2026-08') ? 'text-rose-400 font-semibold' : ''}>Dec 2026</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}

export function NocPage({ onNavigate }) {
  const { canEdit } = useRole();

  return (
    <PageShell pageId="ph-noc" title="NOC Management" subtitle="No-objection certificates and league releases" icon="Shield" onNavigate={onNavigate} actions={canEdit('ph-noc') && <button type="button" className="btn-primary text-xs">New NOC request</button>}>
      <div className="flex-1 min-h-0 glass-scroll space-y-3 overflow-auto">
        {nocRequests.map((n, i) => (
          <div key={i} className="glass-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-bold text-sm">{n.player}</p>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{n.league} · {n.dates}</p>
            </div>
            <span className={`pill ${n.status === 'Pending' ? 'pill-pending' : 'pill-progress'}`}>{n.status}</span>
            <p className="text-[10px] w-full" style={{ color: 'var(--text-muted)' }}>Submitted {n.submitted}</p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function WelfarePage({ onNavigate }) {
  return (
    <PageShell pageId="ph-welfare" title="Welfare" subtitle="Player welfare payments and support" icon="HeartHandshake" onNavigate={onNavigate}>
      <div className="glass-card flex-1 min-h-0 overflow-auto glass-scroll">
        <table className="data-table">
          <thead><tr><th>Player</th><th>Type</th><th>Amount (MYR)</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {welfarePayments.map((w, i) => (
              <tr key={i}>
                <td className="font-semibold">{w.player}</td>
                <td>{w.type}</td>
                <td>{w.amount}</td>
                <td><span className={`pill ${w.status === 'Processed' ? 'pill-done' : 'pill-pending'}`}>{w.status}</span></td>
                <td>{w.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
