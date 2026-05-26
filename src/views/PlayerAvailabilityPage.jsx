import React, { useState } from 'react';
import { ArrowLeft, Users } from 'lucide-react';
import { playerAvailability } from '../data/mockData';

const statusPill = (s) => {
  if (s === 'Available') return 'pill pill-available';
  if (s === 'Injured') return 'pill pill-injured';
  if (s === 'NOC Pending') return 'pill pill-noc';
  if (s === 'League NOC') return 'pill pill-league';
  return 'pill pill-pending';
};

const squads = ['All', 'National Men', 'National Women', 'Malaysia Men', 'Malaysia Women'];
const squadColors = { 'National Men': '#7c6cf0', 'National Women': '#a78bfa', 'Malaysia Men': '#5b8af5', 'Malaysia Women': '#ff6b9d' };

const PlayerAvailabilityPage = ({ onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? playerAvailability : playerAvailability.filter(p => p.squad === filter);

  const available = playerAvailability.filter(p => p.status === 'Available').length;
  const injured = playerAvailability.filter(p => p.status === 'Injured').length;
  const noc = playerAvailability.length - available - injured;

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 overflow-hidden page-enter">
      <header className="flex items-center justify-between shrink-0 mb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('dashboard')} className="back-btn"><ArrowLeft className="w-4 h-4" /> Back</button>
          <div>
            <h2 className="page-title flex items-center gap-2"><Users className="w-5 h-5" style={{ color: '#00d68f' }} /> Player Availability</h2>
            <p className="page-subtitle">{playerAvailability.length} players across all squads</p>
          </div>
        </div>

        {/* Summary pills */}
        <div className="flex gap-3 items-center">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(0,214,143,0.08)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: '#00d68f' }} />
            <span className="text-[11px] font-semibold" style={{ color: '#00d68f' }}>{available} Available</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(255,107,107,0.08)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: '#ff6b6b' }} />
            <span className="text-[11px] font-semibold" style={{ color: '#ff6b6b' }}>{injured} Injured</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(167,139,250,0.08)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: '#a78bfa' }} />
            <span className="text-[11px] font-semibold" style={{ color: '#a78bfa' }}>{noc} NOC</span>
          </div>
        </div>
      </header>

      {/* Filter tabs */}
      <div className="flex gap-1.5 mb-4 shrink-0">
        {squads.map(sq => (
          <button key={sq} onClick={() => setFilter(sq)} className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all border ${filter === sq ? 'text-white' : 'border-transparent'}`} style={filter === sq ? { background: 'rgba(124,108,240,0.15)', color: 'var(--accent-light)', borderColor: 'rgba(124,108,240,0.3)' } : { color: 'var(--text-muted)' }}>
            {sq}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 glass-scroll overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filtered.map((player, idx) => (
            <div key={idx} className="glass-card p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border border-white/10 shrink-0" style={{ background: (squadColors[player.squad] || '#7c6cf0') + '18', color: squadColors[player.squad] || '#7c6cf0' }}>
                {player.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{player.name}</p>
                <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{player.squad}</p>
              </div>
              <span className={statusPill(player.status)}>{player.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayerAvailabilityPage;
