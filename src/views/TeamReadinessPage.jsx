import React, { useState } from 'react';
import { ArrowLeft, Activity } from 'lucide-react';
import { teamReadinessData } from '../data/mockData';

const statusPill = (s) => {
  if (s === 'Done') return 'pill pill-done';
  if (s === 'In Progress') return 'pill pill-progress';
  return 'pill pill-pending';
};

const TeamReadinessPage = ({ onNavigate }) => {
  const [activeSquadIndex, setActiveSquadIndex] = useState(0);

  const selectedSquad = teamReadinessData[activeSquadIndex];

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 overflow-hidden page-enter">
      <header className="flex items-center justify-between shrink-0 mb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('dashboard')} className="back-btn"><ArrowLeft className="w-4 h-4" /> Back</button>
          <div>
            <h2 className="page-title flex items-center gap-2"><Activity className="w-5 h-5" style={{ color: '#7c6cf0' }} /> Team Readiness</h2>
            <p className="page-subtitle">Video analysis readiness across all squads</p>
          </div>
        </div>
      </header>

      <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-6 overflow-hidden">
        
        {/* Master List: Squad Selection */}
        <div className="w-full md:w-1/3 lg:w-1/4 flex flex-col gap-3 glass-scroll overflow-y-auto pr-2 pb-4">
          {teamReadinessData.map((squad, idx) => {
            const isActive = activeSquadIndex === idx;
            return (
              <div 
                key={squad.abbr} 
                onClick={() => setActiveSquadIndex(idx)}
                className={`glass-card p-4 cursor-pointer transition-all border ${isActive ? 'bg-card-hover border-violet-500/50 shadow-lg shadow-violet-500/10' : 'border-transparent'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold border border-white/10 shrink-0" style={{ background: squad.color + '18', color: squad.color }}>
                    {squad.abbr}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-primary truncate">{squad.squad}</h3>
                    <p className="text-[10px] text-muted truncate">
                      {squad.metrics.filter(m => m.status === 'Done').length} of {squad.metrics.length} complete
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail View: Selected Squad Metrics */}
        <div className="flex-1 glass-card p-6 glass-scroll overflow-y-auto">
          {selectedSquad && (
            <>
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-glass">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold border border-white/10 shrink-0" style={{ background: selectedSquad.color + '18', color: selectedSquad.color }}>
                  {selectedSquad.abbr}
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-primary">{selectedSquad.squad}</h3>
                  <p className="text-sm text-secondary">
                    {Math.round(selectedSquad.metrics.reduce((s, m) => s + (m.completed / m.total), 0) / selectedSquad.metrics.length * 100)}% Overall Readiness
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {selectedSquad.metrics.map((metric, idx) => {
                  const pct = Math.round((metric.completed / metric.total) * 100);
                  const barColor = metric.status === 'Done' ? '#00d68f' : metric.status === 'In Progress' ? '#ffb547' : '#7d8699';
                  return (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-bold text-primary">{metric.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold text-muted">{metric.completed} / {metric.total} items</span>
                          <span className={statusPill(metric.status)}>{metric.status}</span>
                        </div>
                      </div>
                      <div className="progress-track h-3 rounded-lg bg-card border border-glass overflow-hidden">
                        <div className="progress-fill h-full rounded-lg" style={{ '--progress-width': `${pct}%`, background: `linear-gradient(90deg, ${barColor}aa, ${barColor})`, animationDelay: `${idx * 0.1}s` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default TeamReadinessPage;
