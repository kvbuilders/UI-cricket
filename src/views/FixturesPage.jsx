import React, { useState } from 'react';
import { ArrowLeft, CalendarDays, MapPin, CheckCircle2, XCircle, ChevronLeft, ChevronRight, List, Calendar as CalendarIcon } from 'lucide-react';
import { upcomingFixtures } from '../data/mockData';

const typeClass = (t) => t === 'Home' ? 'pill pill-home' : t === 'Away' ? 'pill pill-away' : 'pill pill-camp';

const FixturesPage = ({ onNavigate }) => {
  const [view, setView] = useState('calendar'); // 'list' or 'calendar'
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1)); // Start at May 2026

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const currentMonthName = currentDate.toLocaleString('default', { month: 'long' });
  const currentYear = currentDate.getFullYear();
  
  const daysInMonth = new Date(currentYear, currentDate.getMonth() + 1, 0).getDate();
  const startDayOfWeek = new Date(currentYear, currentDate.getMonth(), 1).getDay();

  // Build calendar days
  const calendarDays = [];
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarDays.push({ empty: true, key: `empty-${i}` });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(currentYear, currentDate.getMonth(), i);
    const fixture = upcomingFixtures.find(f => {
      const fd = new Date(f.date);
      return fd.getDate() === i && fd.getMonth() === currentDate.getMonth() && fd.getFullYear() === currentYear;
    });
    calendarDays.push({ date: i, fullDate: d, fixture, key: `day-${i}` });
  }

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 overflow-hidden page-enter">
      <header className="flex items-center justify-between shrink-0 mb-4">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')} className="back-btn"><ArrowLeft className="w-4.5 h-4.5" /> Back</button>
          <div>
            <h2 className="page-title flex items-center gap-2"><CalendarDays className="w-6 h-6" style={{ color: '#5b8af5' }} /> Fixtures & Events</h2>
            <p className="page-subtitle text-sm">Full calendar and event schedule</p>
          </div>
        </div>
        <div className="flex items-center p-1 rounded-xl bg-card border border-glass">
          <button 
            onClick={() => setView('calendar')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${view === 'calendar' ? 'bg-blue-500/10 text-blue-500' : 'text-muted hover:text-primary'}`}
          >
            <CalendarIcon className="w-4 h-4" /> Calendar
          </button>
          <button 
            onClick={() => setView('list')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${view === 'list' ? 'bg-blue-500/10 text-blue-500' : 'text-muted hover:text-primary'}`}
          >
            <List className="w-4 h-4" /> List
          </button>
        </div>
      </header>

      <div className="flex-1 min-h-0 glass-scroll overflow-y-auto pr-2">
        {view === 'calendar' ? (
          <div className="glass-card p-4 flex flex-col h-full">
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h3 className="text-lg font-bold text-primary">{currentMonthName} {currentYear}</h3>
              <div className="flex gap-2">
                <button onClick={handlePrevMonth} className="p-1.5 rounded-lg bg-card border border-glass hover:bg-card-hover"><ChevronLeft className="w-4 h-4" /></button>
                <button onClick={handleNextMonth} className="p-1.5 rounded-lg bg-card border border-glass hover:bg-card-hover"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 gap-2 mb-2 shrink-0">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="text-center text-[10px] font-bold text-muted uppercase tracking-wider">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 auto-rows-fr gap-2 flex-1 min-h-0">
              {calendarDays.map((day) => (
                <div 
                  key={day.key} 
                  className={`relative border rounded-lg p-1.5 transition-all flex flex-col overflow-hidden min-h-0 cursor-pointer ${day.empty ? 'border-transparent bg-transparent cursor-default' : 'border-glass bg-card hover:border-glass-hover hover:-translate-y-0.5'}`}
                  style={day.fixture ? { borderColor: 'rgba(91,138,245,0.4)', background: 'linear-gradient(to bottom right, rgba(91,138,245,0.1), rgba(91,138,245,0.02))' } : {}}
                >
                  {!day.empty && (
                    <>
                      <div className="flex justify-between items-start w-full shrink-0">
                        <span className={`text-[10px] font-bold ${day.fixture ? 'text-blue-500' : 'text-secondary'}`}>{day.date}</span>
                        {day.fixture && (
                          <span className={typeClass(day.fixture.type)} style={{ fontSize: '7px', padding: '2px 4px', lineHeight: '1', borderRadius: '4px' }}>
                            {day.fixture.type}
                          </span>
                        )}
                      </div>
                      
                      {day.fixture && (
                        <div className="flex-1 flex flex-col items-center justify-center text-center mt-1 overflow-hidden">
                          <p className="text-[10px] md:text-[11px] font-bold text-primary leading-tight line-clamp-3">
                            {day.fixture.name}
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingFixtures.map((fixture) => {
              const dt = new Date(fixture.date);
              const day = dt.getDate();
              const month = dt.toLocaleDateString('en', { month: 'short' });
              const weekday = dt.toLocaleDateString('en', { weekday: 'short' });

              return (
                <div key={fixture.id} className="glass-card p-5 flex flex-col md:flex-row md:items-center gap-5">
                  <div className="flex items-center gap-4 shrink-0">
                    <div className="w-14 h-14 rounded-xl flex flex-col items-center justify-center border bg-card border-glass shadow-sm">
                      <span className="text-[10px] font-bold text-muted">{month}</span>
                      <span className="text-xl font-extrabold leading-none text-primary">{day}</span>
                    </div>
                    <div className="w-px h-10 bg-glass-border hidden md:block"></div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-base font-bold text-primary mb-1">{fixture.name}</h3>
                        <div className="flex items-center gap-1.5 mb-2">
                          <MapPin className="w-3.5 h-3.5 text-muted" />
                          <span className="text-xs text-secondary">{fixture.venue}</span>
                          <span className="text-xs text-muted ml-2">({weekday})</span>
                        </div>
                        <span className={typeClass(fixture.type)}>{fixture.type}</span>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2">
                        {fixture.venueReady ? (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span className="text-[10px] font-bold text-emerald-500">Venue Ready</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20">
                            <XCircle className="w-4 h-4 text-rose-500" />
                            <span className="text-[10px] font-bold text-rose-500">Not Ready</span>
                          </div>
                        )}
                        <button className="text-[10px] font-bold text-blue-500 hover:text-blue-400 underline underline-offset-2">Edit Details</button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default FixturesPage;
