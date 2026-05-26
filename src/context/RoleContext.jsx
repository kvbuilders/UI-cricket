import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  ROLES, TEAMS, getPageAccess, canAccessPage, canEditPage, filterByTeam, isPageInSidebar,
} from '../config/rbac';

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
  const [roleId, setRoleId] = useState('head_ops');
  const [teamFilter, setTeamFilter] = useState('All Teams');

  const role = ROLES[roleId];
  const effectiveTeam = role?.assignedTeam || (teamFilter === 'All Teams' ? null : teamFilter);

  const value = useMemo(() => ({
    roleId,
    role,
    setRoleId: (id) => {
      setRoleId(id);
      const r = ROLES[id];
      if (r?.assignedTeam) setTeamFilter(r.assignedTeam);
      else if (!r?.assignedTeam) setTeamFilter('All Teams');
    },
    teamFilter,
    setTeamFilter,
    effectiveTeam,
    teams: TEAMS,
    getAccess: (pageId) => getPageAccess(roleId, pageId),
    canAccess: (pageId) => canAccessPage(roleId, pageId),
    canNavigate: (pageId) => isPageInSidebar(roleId, pageId),
    canEdit: (pageId) => canEditPage(roleId, pageId),
    filterTeam: (items) => filterByTeam(items, roleId, teamFilter),
    showTeamFilter: !role?.assignedTeam,
  }), [roleId, role, teamFilter, effectiveTeam]);

  return (
    <RoleContext.Provider value={value}>{children}</RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within RoleProvider');
  return ctx;
}
