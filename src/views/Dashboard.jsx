import React from 'react';
import StatCard from '../components/StatCard';
import {
  kpiStats, teamReadinessData, upcomingFixtures,
  playerAvailability, budgetData, complianceData, actionItems
} from '../data/mockData';
import {
  Activity, CalendarDays, Users, Wallet, ShieldCheck,
  ClipboardList, ArrowRight, Bell, Search, Upload, Sun, Moon
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// --- SVG Gauge Component ---
const CircularGauge = ({ percentage, color, size = 120, strokeWidth = 12 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke="var(--glass-border)" strokeWidth={strokeWidth} fill="none"
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth={strokeWidth} fill="none"
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>{percentage}%</span>
        <span className="text-[10px] font-medium" style={{ color: 'var(--text-muted)' }}>Readiness</span>
      </div>
    </div>
  );
};

// --- SVG Donut Chart Component ---
const DonutChart = ({ data, size = 120, strokeWidth = 16 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  let currentOffset = 0;
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke="var(--glass-border)" strokeWidth={strokeWidth} fill="none"
        />
        {data.map((item, i) => {
          const strokeLength = (item.value / total) * circumference;
          const offset = currentOffset;
          currentOffset += strokeLength;
          return (
            <circle
              key={i}
              cx={size / 2} cy={size / 2} r={radius}
              stroke={item.color} strokeWidth={strokeWidth} fill="none"
              strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>{total}</span>
        <span className="text-[10px] font-medium" style={{ color: 'var(--text-muted)' }}>Players</span>
      </div>
    </div>
  );
};

const Dashboard = ({ onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  // Data processing
  const totalMetrics = teamReadinessData.reduce((s, t) => s + t.metrics.length, 0);
  const doneMetrics = teamReadinessData.reduce((s, t) => s + t.metrics.filter(m => m.status === 'Done').length, 0);
  const readinessPct = Math.round((doneMetrics / totalMetrics) * 100);

  const nextFixture = upcomingFixtures[0];
  const availableCount = playerAvailability.filter(p => p.status === 'Available').length;
  const injuredCount = playerAvailability.filter(p => p.status === 'Injured').length;
  const nocCount = playerAvailability.length - availableCount - injuredCount;

  const totalBudget = budgetData.reduce((s, b) => s + b.total, 0);
  const totalSpent = budgetData.reduce((s, b) => s + b.spent, 0);
  const budgetPct = Math.round((totalSpent / totalBudget) * 100);

  const overdueCompliance = complianceData.filter(c => c.status === 'Overdue').length;
  const urgentActions = actionItems.filter(a => a.urgency === 'Urgent');

  return (
    <div className="h-full flex flex-col p-6 lg:p-8 overflow-hidden page-enter">
      {/* Header */}
      <header className="flex items-center justify-between shrink-0 mb-6">
        <div>
          <h2 className="page-title text-2xl">Dashboard</h2>
          <p className="page-subtitle text-sm">{today}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text" placeholder="Search players, events, tasks..."
              className="pl-9 pr-4 py-2.5 rounded-xl text-xs font-medium w-64 transition-all focus:w-72"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', outline: 'none' }}
            />
          </div>
          <button onClick={toggleTheme} className="theme-toggle relative" style={{ width: 40, height: 40 }}>
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>
          <button className="theme-toggle relative" style={{ width: 40, height: 40 }}>
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center border-2 border-transparent" style={{ background: 'var(--accent-hot)', borderColor: 'var(--bg-base)' }}>3</span>
          </button>
        </div>
      </header>

      {/* KPI Command Strip */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 shrink-0 mb-6">
        {kpiStats.map((stat, i) => (
          <StatCard key={i} {...stat} index={i} />
        ))}
      </section>

      {/* Overview Grid — 3 high-level panels */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 shrink-0">
        
        {/* 1. Team Readiness */}
        <div className="overview-card flex flex-col opacity-0 animate-fadeIn stagger-1" onClick={() => onNavigate('readiness')}>
          <div className="flex items-center justify-between p-5 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-violet-500/10 text-violet-500">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-primary">Team Readiness</h3>
                <p className="text-xs text-muted">Overall Squad Average</p>
              </div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center py-4">
            <CircularGauge percentage={readinessPct} color="#7c6cf0" size={140} />
          </div>
          <div className="px-5 pb-4 pt-2 flex justify-end">
             <span className="text-xs font-semibold flex items-center gap-1 text-violet-500">View Details <ArrowRight className="w-3.5 h-3.5" /></span>
          </div>
        </div>

        {/* 2. Fixtures & Events */}
        <div className="overview-card flex flex-col opacity-0 animate-fadeIn stagger-2" onClick={() => onNavigate('fixtures')}>
          <div className="flex items-center justify-between p-5 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-500/10 text-blue-500">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-primary">Next Match</h3>
                <p className="text-xs text-muted">Fixtures & Events</p>
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center px-5 py-4 text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
               <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shadow-lg">
                 <span className="text-sm font-bold text-white">MAS</span>
               </div>
               <span className="text-lg font-bold text-muted">VS</span>
               <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 shadow-lg">
                 <span className="text-sm font-bold text-white">SGP</span>
               </div>
            </div>
            <p className="text-sm font-bold text-primary">{nextFixture?.name}</p>
            <p className="text-xs text-muted mt-1 bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full inline-block font-semibold">Starts in 2 Days 4 Hrs</p>
          </div>
          <div className="px-5 pb-4 pt-2 flex justify-end">
             <span className="text-xs font-semibold flex items-center gap-1 text-blue-500">View Details <ArrowRight className="w-3.5 h-3.5" /></span>
          </div>
        </div>

        {/* 6. Action Items (Urgent Only) */}
        <div className="overview-card flex flex-col opacity-0 animate-fadeIn stagger-6" onClick={() => onNavigate('actions')}>
          <div className="flex items-center justify-between p-5 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-pink-500/10 text-pink-500">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-primary">Urgent Tasks</h3>
                <p className="text-xs text-muted">Immediate action required</p>
              </div>
            </div>
            <span className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs font-bold">{urgentActions.length}</span>
          </div>
          <div className="flex-1 px-5 py-2 space-y-3">
            {urgentActions.slice(0, 3).map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shadow-[0_0_8px_rgba(244,63,94,0.6)] shrink-0"></div>
                <div>
                  <p className="text-xs font-semibold text-primary line-clamp-1">{a.task}</p>
                  <p className="text-[10px] text-muted mt-0.5">{a.linkedEvent}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="px-5 pb-4 pt-2 flex justify-end">
             <span className="text-xs font-semibold flex items-center gap-1 text-pink-500">View Details <ArrowRight className="w-3.5 h-3.5" /></span>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Dashboard;