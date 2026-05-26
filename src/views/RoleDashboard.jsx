import React from 'react';
import StatCard from '../components/StatCard';
import { useRole } from '../context/RoleContext';
import { useTheme } from '../context/ThemeContext';
import {
  roleDashboardConfig, actionItemsByRole, notifications,
  players, tours, fixtures, budgetLines,
} from '../data/cricketData';
import {
  Bell, Search, Sun, Moon, ArrowRight, AlertTriangle,
  CheckCircle2, Plane, Users, Wallet,
} from 'lucide-react';

const RoleDashboard = ({ onNavigate }) => {
  const { roleId, role, filterTeam, canNavigate } = useRole();
  const { theme, toggleTheme } = useTheme();
  const config = roleDashboardConfig[roleId] || roleDashboardConfig.head_ops;
  const actions = actionItemsByRole[roleId] || actionItemsByRole.head_ops;
  const scopedPlayers = filterTeam(players);
  const availablePct = scopedPlayers.length
    ? Math.round((scopedPlayers.filter((p) => p.status === 'Available').length / scopedPlayers.length) * 100)
    : 78;

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  const visibleNotifs = notifications.filter((n) => canNavigate(n.action));

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 overflow-hidden page-enter">
      <header className="flex items-center justify-between shrink-0 mb-5 gap-4 flex-wrap">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: role?.color }}>{role?.label}</p>
          <h2 className="page-title text-xl lg:text-2xl">
            {roleId === 'ceo' ? 'Executive Overview' : roleId === 'finance' ? 'Finance Command' : roleId === 'logistics_events' ? 'Operations Hub' : 'Dashboard'}
          </h2>
          <p className="page-subtitle">{today}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 rounded-xl text-xs w-52"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }}
            />
          </div>
          <button type="button" onClick={toggleTheme} className="theme-toggle" style={{ width: 36, height: 36 }}>
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button type="button" className="theme-toggle relative" style={{ width: 36, height: 36 }}>
            <Bell className="w-4 h-4" />
            {visibleNotifs.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center" style={{ background: 'var(--accent-hot)' }}>
                {visibleNotifs.length}
              </span>
            )}
          </button>
        </div>
      </header>

      <section className={`grid gap-3 shrink-0 mb-5 ${config.kpis.length >= 5 ? 'grid-cols-2 lg:grid-cols-5' : 'grid-cols-2 lg:grid-cols-4'}`}>
        {config.kpis.map((stat, i) => (
          <StatCard key={stat.title} {...stat} index={i} />
        ))}
      </section>

      <section className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-3 gap-4 overflow-hidden">
        {/* Action queue */}
        <div className="glass-card flex flex-col min-h-0 lg:col-span-1">
          <div className="panel-header">
            <h3>Priority actions</h3>
            <span className="pill pill-urgent">{actions.filter((a) => a.urgency === 'Urgent').length} urgent</span>
          </div>
          <div className="panel-body glass-scroll space-y-2">
            {actions.map((a, i) => (
              <button
                key={i}
                type="button"
                className="action-row w-full text-left"
                onClick={() => canNavigate(a.page) && onNavigate(a.page)}
              >
                <div className={`w-2 h-2 rounded-full shrink-0 ${a.urgency === 'Urgent' ? 'bg-rose-500' : 'bg-amber-400'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate">{a.task}</p>
                  <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{a.urgency}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
              </button>
            ))}
          </div>
        </div>

        {/* Role-specific center panel */}
        <div className="glass-card flex flex-col min-h-0 lg:col-span-1">
          {roleId === 'ceo' && (
            <>
              <div className="panel-header"><h3>Monthly snapshot</h3></div>
              <div className="panel-body space-y-4">
                <div className="exec-metric"><span>Squad health</span><strong style={{ color: '#00d68f' }}>{availablePct}%</strong></div>
                <div className="exec-metric"><span>Active tours</span><strong>{tours.length}</strong></div>
                <div className="exec-metric"><span>Budget utilisation</span><strong>64%</strong></div>
                <div className="exec-metric"><span>Compliance overdue</span><strong style={{ color: '#ff6b6b' }}>2</strong></div>
                <button type="button" className="btn-primary w-full mt-2" onClick={() => onNavigate('stk-reports')}>
                  Export monthly PDF
                </button>
              </div>
            </>
          )}
          {(roleId === 'team_manager' || roleId === 'head_ops') && (
            <>
              <div className="panel-header"><h3>Tour checklist</h3><Plane className="w-4 h-4" style={{ color: 'var(--accent)' }} /></div>
              <div className="panel-body glass-scroll space-y-2">
                {tours[0]?.checklist.map((c, i) => (
                  <div key={i} className="checklist-row">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${c.done ? 'text-emerald-400' : 'opacity-30'}`} />
                    <span className={`text-xs flex-1 ${c.done ? '' : 'font-medium'}`}>{c.item}</span>
                    {!c.done && <span className="pill pill-pending">Pending</span>}
                  </div>
                ))}
                <button type="button" className="text-xs font-semibold mt-2 flex items-center gap-1" style={{ color: 'var(--accent)' }} onClick={() => onNavigate('tours-detail')}>
                  Open tour detail <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </>
          )}
          {roleId === 'coach_physio' && (
            <>
              <div className="panel-header"><h3>Availability board</h3><Users className="w-4 h-4" style={{ color: '#38bdf8' }} /></div>
              <div className="panel-body glass-scroll space-y-1.5">
                {scopedPlayers.slice(0, 6).map((p) => (
                  <div key={p.id} className="player-mini-row row-hover rounded-lg px-2 py-1.5">
                    <span className="text-xs font-medium">{p.name}</span>
                    <span className={`pill ${p.status === 'Available' ? 'pill-available' : p.status === 'Injured' ? 'pill-urgent' : 'pill-noc'}`}>{p.status}</span>
                  </div>
                ))}
                <button type="button" className="text-xs font-semibold mt-2 flex items-center gap-1" style={{ color: '#38bdf8' }} onClick={() => onNavigate('ph-availability')}>
                  Full calendar <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </>
          )}
          {roleId === 'finance' && (
            <>
              <div className="panel-header"><h3>Budget vs actuals</h3><Wallet className="w-4 h-4" style={{ color: '#ffb547' }} /></div>
              <div className="panel-body glass-scroll space-y-3">
                {budgetLines.slice(0, 4).map((b, i) => {
                  const pct = Math.round((b.actual / b.planned) * 100);
                  return (
                    <div key={i}>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="truncate pr-2">{b.tour} — {b.category}</span>
                        <span className="font-bold">{pct}%</span>
                      </div>
                      <div className="progress-track"><div className="progress-fill" style={{ '--progress-width': `${Math.min(pct, 100)}%`, background: pct > 90 ? '#ff6b6b' : '#7c6cf0' }} /></div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
          {roleId === 'logistics_events' && (
            <>
              <div className="panel-header"><h3>Next match readiness</h3></div>
              <div className="panel-body">
                <div className="text-center py-4">
                  <div className="text-3xl font-extrabold mb-1" style={{ color: '#00d68f' }}>92%</div>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Malaysia vs Singapore</p>
                  <p className="text-[10px] mt-1">Kinrara — 18 May 2026</p>
                </div>
                <button type="button" className="btn-primary w-full" onClick={() => onNavigate('mo-venue')}>Venue checklist</button>
              </div>
            </>
          )}
        </div>

        {/* Notifications / quick links */}
        <div className="glass-card flex flex-col min-h-0 lg:col-span-1">
          <div className="panel-header"><h3>{roleId === 'ceo' ? 'Reports & alerts' : 'Notifications'}</h3></div>
          <div className="panel-body glass-scroll space-y-2">
            {visibleNotifs.map((n) => (
              <button
                key={n.id}
                type="button"
                className="notif-row w-full text-left"
                onClick={() => onNavigate(n.action)}
              >
                <AlertTriangle className={`w-4 h-4 shrink-0 ${n.type === 'urgent' ? 'text-rose-400' : 'text-amber-400'}`} />
                <span className="text-xs flex-1">{n.text}</span>
                <ArrowRight className="w-3 h-3 shrink-0 opacity-50" />
              </button>
            ))}
            {roleId === 'ceo' && (
              <div className="grid grid-cols-2 gap-2 pt-2">
                {['stk-reports', 'fin-tour-budget', 'stk-compliance'].filter(canNavigate).map((id) => (
                  <button key={id} type="button" className="quick-link-btn" onClick={() => onNavigate(id)}>
                    {id.replace('stk-', '').replace('fin-', '').replace(/-/g, ' ')}
                  </button>
                ))}
              </div>
            )}
            {roleId === 'head_ops' && (
              <div className="pt-2 space-y-2">
                <p className="text-[10px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>Upcoming fixtures</p>
                {fixtures.slice(0, 3).map((f) => (
                  <div key={f.id} className="text-xs py-2 px-2 rounded-lg row-hover" style={{ background: 'var(--bg-card)' }}>
                    <p className="font-semibold">{f.match}</p>
                    <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{f.date} · {f.team}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoleDashboard;
