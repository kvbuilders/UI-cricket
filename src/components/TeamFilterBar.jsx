import React from 'react';
import { Filter } from 'lucide-react';
import { useRole } from '../context/RoleContext';
import { TEAMS } from '../config/rbac';

const TeamFilterBar = () => {
  const { showTeamFilter, teamFilter, setTeamFilter, effectiveTeam, role } = useRole();

  if (!showTeamFilter && effectiveTeam) {
    return (
      <div className="team-scope-bar">
        <Filter className="w-3.5 h-3.5" />
        <span>Scoped to <strong>{effectiveTeam}</strong></span>
      </div>
    );
  }

  if (!showTeamFilter) return null;

  const options = ['All Teams', ...TEAMS];

  return (
    <div className="team-filter-bar">
      <Filter className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
      {options.map((t) => (
        <button
          key={t}
          type="button"
          className={`team-chip ${teamFilter === t ? 'active' : ''}`}
          onClick={() => setTeamFilter(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
};

export default TeamFilterBar;
