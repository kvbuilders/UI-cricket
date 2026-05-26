import React from 'react';
import * as Icons from 'lucide-react';

const colorMap = {
  purple: { icon: 'text-violet-400',  bg: 'bg-violet-400/10',  glow: 'glow-purple' },
  blue:   { icon: 'text-blue-400',    bg: 'bg-blue-400/10',    glow: 'glow-blue' },
  pink:   { icon: 'text-pink-400',    bg: 'bg-pink-400/10',    glow: 'glow-pink' },
  green:  { icon: 'text-emerald-400', bg: 'bg-emerald-400/10', glow: 'glow-green' },
  amber:  { icon: 'text-amber-400',   bg: 'bg-amber-400/10',   glow: 'glow-amber' },
};

const StatCard = ({ title, value, subtitle, trend, icon, color = 'purple', urgentCount, index = 0 }) => {
  const IconComponent = Icons[icon] || Icons.HelpCircle;
  const c = colorMap[color] || colorMap.purple;

  return (
    <div className={`glass-kpi p-4 flex flex-col justify-between opacity-0 animate-fadeIn stagger-${index + 1}`}>
      <div className="flex items-center justify-between mb-3">
        <div className={`icon-glow ${c.bg} ${c.glow}`}>
          <IconComponent className={`w-[18px] h-[18px] ${c.icon}`} />
        </div>
        {trend && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{ color: 'var(--accent)', background: 'rgba(124,108,240,0.1)', borderColor: 'rgba(124,108,240,0.2)' }}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{title}</p>
        <div className="flex items-end gap-2">
          <span className="text-2xl font-extrabold leading-none" style={{ color: 'var(--text-primary)' }}>{value}</span>
          {urgentCount != null && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border" style={{ color: 'var(--status-urgent)', background: 'var(--pill-urgent-bg)', borderColor: 'var(--pill-urgent-border)' }}>
              {urgentCount} urgent
            </span>
          )}
        </div>
        {subtitle && <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>}
      </div>
    </div>
  );
};

export default StatCard;