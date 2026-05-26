import React from 'react';
import PageShell from '../../components/PageShell';
import { useRole } from '../../context/RoleContext';
import { travelCards, accommodations, mealPlans } from '../../data/cricketData';
import { AlertTriangle, Plane, Hotel, UtensilsCrossed } from 'lucide-react';

export function TravelTrackerPage({ onNavigate }) {
  const { filterTeam } = useRole();
  const list = filterTeam(travelCards.map((t) => ({ ...t, squad: t.squad })));

  return (
    <PageShell pageId="log-travel" title="Travel Tracker" subtitle="Per-player flight, visa, and passport alerts" icon="Plane" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-3 overflow-auto glass-scroll pb-2">
        {list.map((t, i) => (
          <div key={i} className={`glass-card p-4 ${t.passportAlert ? 'border-rose-500/40' : ''}`}>
            {t.passportAlert && (
              <div className="flex items-center gap-2 text-rose-400 text-xs font-semibold mb-2">
                <AlertTriangle className="w-4 h-4" /> Passport expires before tour departure
              </div>
            )}
            <p className="font-bold">{t.player}</p>
            <p className="text-[10px] mb-3" style={{ color: 'var(--text-muted)' }}>{t.squad}</p>
            <div className="space-y-2 text-xs">
              <Row label="Flight" value={`${t.flight} (${t.pnr})`} />
              <Row label="Status" value={t.status} />
              <Row label="Hotel" value={t.hotel} />
              <Row label="Dietary" value={t.dietary} />
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-2">
      <span style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span className="font-semibold text-right">{value}</span>
    </div>
  );
}

export function AccommodationPage({ onNavigate }) {
  return (
    <PageShell pageId="log-accommodation" title="Accommodation" subtitle="Hotel blocks and room confirmations" icon="Hotel" onNavigate={onNavigate}>
      <div className="flex-1 min-h-0 overflow-auto glass-scroll space-y-3">
        {accommodations.map((a, i) => (
          <div key={i} className="glass-card p-4">
            <div className="flex justify-between mb-2">
              <h4 className="font-bold text-sm">{a.tour}</h4>
              <span className="pill pill-done">{a.confirmed}/{a.rooms} rooms</span>
            </div>
            <p className="text-sm font-medium">{a.hotel}</p>
            <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>Check-in {a.checkIn} → {a.checkOut}</p>
            <div className="progress-track mt-3">
              <div className="progress-fill" style={{ '--progress-width': `${(a.confirmed / a.rooms) * 100}%`, background: '#34d399' }} />
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export function MealsPage({ onNavigate }) {
  const { canEdit } = useRole();
  const plan = mealPlans[0];

  return (
    <PageShell pageId="log-meals" title="Meals & Dietary" subtitle="Dietary requirements and catering plans" icon="UtensilsCrossed" onNavigate={onNavigate} actions={canEdit('log-meals') && <button type="button" className="btn-primary text-xs">Edit plan</button>}>
      <div className="glass-card p-5 max-w-lg">
        <h4 className="font-bold mb-4">{plan?.tour}</h4>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[{ l: 'Halal', v: plan?.halal }, { l: 'Vegetarian', v: plan?.vegetarian }, { l: 'Gluten-free', v: plan?.glutenFree }].map((x) => (
            <div key={x.l} className="text-center p-3 rounded-xl" style={{ background: 'var(--bg-elevated)' }}>
              <p className="text-xl font-bold">{x.v}</p>
              <p className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>{x.l}</p>
            </div>
          ))}
        </div>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{plan?.notes}</p>
      </div>
    </PageShell>
  );
}
