// Role × Page access matrix — page-level RBAC for demo

export const ROLES = {
  head_ops: {
    id: 'head_ops',
    label: 'Head of Cricket Ops',
    shortLabel: 'Head of Ops',
    initials: 'HO',
    color: '#7c6cf0',
    assignedTeam: null,
    description: 'Full operational control across all national teams',
  },
  ceo: {
    id: 'ceo',
    label: 'CEO / Director of Cricket',
    shortLabel: 'Director',
    initials: 'DC',
    color: '#5b8af5',
    assignedTeam: null,
    description: 'Executive summary and read-only oversight',
  },
  team_manager: {
    id: 'team_manager',
    label: 'Team Manager',
    shortLabel: 'Team Manager',
    initials: 'TM',
    color: '#34d399',
    assignedTeam: 'National Men',
    description: 'Day-to-day operations for assigned squad',
  },
  coach_physio: {
    id: 'coach_physio',
    label: 'Coach & Physio',
    shortLabel: 'Coach / Physio',
    initials: 'CP',
    color: '#38bdf8',
    assignedTeam: 'National Men',
    description: 'Squad fitness, availability, and selection insight',
  },
  finance: {
    id: 'finance',
    label: 'Finance',
    shortLabel: 'Finance',
    initials: 'FN',
    color: '#ffb547',
    assignedTeam: null,
    description: 'Budgets, match fees, and vendor payments',
  },
  logistics_events: {
    id: 'logistics_events',
    label: 'Logistics & Events',
    shortLabel: 'Logistics / Events',
    initials: 'LE',
    color: '#fb923c',
    assignedTeam: null,
    description: 'Travel, venues, and match-day execution',
  },
};

/** @typedef {'none'|'read'|'summary'|'partial'|'edit'|'full'|'own'} AccessLevel */

export const TEAMS = [
  'National Men',
  'National Women',
  'Malaysia A Men',
  'Malaysia A Women',
];

export const NAV_MODULES = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    pages: [{ id: 'dashboard', label: 'Overview' }],
  },
  {
    id: 'player-hub',
    label: 'Player Hub',
    icon: 'Users',
    pages: [
      { id: 'ph-squad', label: 'Squad Overview' },
      { id: 'ph-profile', label: 'Player Profiles' },
      { id: 'ph-availability', label: 'Availability' },
      { id: 'ph-fitness', label: 'Fitness & Injury' },
      { id: 'ph-contracts', label: 'Contracts' },
      { id: 'ph-noc', label: 'NOC Management' },
      { id: 'ph-welfare', label: 'Welfare' },
    ],
  },
  {
    id: 'tours',
    label: 'Tours & Series',
    icon: 'Plane',
    pages: [
      { id: 'tours-calendar', label: 'Tour Calendar' },
      { id: 'tours-detail', label: 'Tour Detail' },
      { id: 'tours-docs', label: 'Documentation' },
    ],
  },
  {
    id: 'match-ops',
    label: 'Match Ops',
    icon: 'Trophy',
    pages: [
      { id: 'mo-schedule', label: 'Schedule' },
      { id: 'mo-venue', label: 'Venue Checklist' },
      { id: 'mo-officials', label: 'Officials' },
      { id: 'mo-postmatch', label: 'Post-Match Report' },
    ],
  },
  {
    id: 'logistics',
    label: 'Logistics',
    icon: 'Truck',
    pages: [
      { id: 'log-travel', label: 'Travel Tracker' },
      { id: 'log-accommodation', label: 'Accommodation' },
      { id: 'log-meals', label: 'Meals & Dietary' },
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: 'Wallet',
    pages: [
      { id: 'fin-tour-budget', label: 'Tour Budget' },
      { id: 'fin-actuals', label: 'Budget vs Actuals' },
      { id: 'fin-match-fees', label: 'Match Fees' },
      { id: 'fin-vendors', label: 'Vendors & Payments' },
    ],
  },
  {
    id: 'stakeholder',
    label: 'Stakeholder',
    icon: 'Building2',
    pages: [
      { id: 'stk-directory', label: 'Directory' },
      { id: 'stk-compliance', label: 'Compliance' },
      { id: 'stk-reports', label: 'Reports' },
    ],
  },
];

// Access: none | read | summary | partial | edit | full | own (scoped to assigned team)
export const PAGE_ACCESS = {
  dashboard: {
    head_ops: 'full', ceo: 'summary', team_manager: 'own', coach_physio: 'own',
    finance: 'partial', logistics_events: 'partial',
  },
  'ph-squad': {
    head_ops: 'full', ceo: 'read', team_manager: 'own', coach_physio: 'own',
    finance: 'none', logistics_events: 'none',
  },
  'ph-profile': {
    head_ops: 'full', ceo: 'read', team_manager: 'partial', coach_physio: 'partial',
    finance: 'partial', logistics_events: 'partial',
  },
  'ph-availability': {
    head_ops: 'full', ceo: 'none', team_manager: 'own', coach_physio: 'edit',
    finance: 'none', logistics_events: 'none',
  },
  'ph-fitness': {
    head_ops: 'full', ceo: 'none', team_manager: 'read', coach_physio: 'edit',
    finance: 'none', logistics_events: 'none',
  },
  'ph-contracts': {
    head_ops: 'full', ceo: 'read', team_manager: 'none', coach_physio: 'none',
    finance: 'read', logistics_events: 'none',
  },
  'ph-noc': {
    head_ops: 'full', ceo: 'read', team_manager: 'none', coach_physio: 'none',
    finance: 'none', logistics_events: 'none',
  },
  'ph-welfare': {
    head_ops: 'full', ceo: 'none', team_manager: 'none', coach_physio: 'none',
    finance: 'partial', logistics_events: 'none',
  },
  'tours-calendar': {
    head_ops: 'full', ceo: 'read', team_manager: 'own', coach_physio: 'own',
    finance: 'read', logistics_events: 'read',
  },
  'tours-detail': {
    head_ops: 'full', ceo: 'read', team_manager: 'own', coach_physio: 'read',
    finance: 'none', logistics_events: 'none',
  },
  'tours-docs': {
    head_ops: 'full', ceo: 'none', team_manager: 'own', coach_physio: 'none',
    finance: 'none', logistics_events: 'none',
  },
  'mo-schedule': {
    head_ops: 'full', ceo: 'read', team_manager: 'own', coach_physio: 'own',
    finance: 'none', logistics_events: 'full',
  },
  'mo-venue': {
    head_ops: 'full', ceo: 'none', team_manager: 'none', coach_physio: 'none',
    finance: 'none', logistics_events: 'full',
  },
  'mo-officials': {
    head_ops: 'full', ceo: 'none', team_manager: 'none', coach_physio: 'none',
    finance: 'none', logistics_events: 'full',
  },
  'mo-postmatch': {
    head_ops: 'full', ceo: 'read', team_manager: 'read', coach_physio: 'none',
    finance: 'none', logistics_events: 'full',
  },
  'log-travel': {
    head_ops: 'full', ceo: 'none', team_manager: 'own', coach_physio: 'none',
    finance: 'none', logistics_events: 'full',
  },
  'log-accommodation': {
    head_ops: 'full', ceo: 'none', team_manager: 'own', coach_physio: 'none',
    finance: 'none', logistics_events: 'full',
  },
  'log-meals': {
    head_ops: 'full', ceo: 'none', team_manager: 'own', coach_physio: 'none',
    finance: 'none', logistics_events: 'full',
  },
  'fin-tour-budget': {
    head_ops: 'full', ceo: 'summary', team_manager: 'none', coach_physio: 'none',
    finance: 'full', logistics_events: 'none',
  },
  'fin-actuals': {
    head_ops: 'full', ceo: 'summary', team_manager: 'none', coach_physio: 'none',
    finance: 'full', logistics_events: 'none',
  },
  'fin-match-fees': {
    head_ops: 'full', ceo: 'none', team_manager: 'none', coach_physio: 'none',
    finance: 'full', logistics_events: 'none',
  },
  'fin-vendors': {
    head_ops: 'full', ceo: 'none', team_manager: 'none', coach_physio: 'none',
    finance: 'full', logistics_events: 'none',
  },
  'stk-directory': {
    head_ops: 'full', ceo: 'read', team_manager: 'none', coach_physio: 'none',
    finance: 'none', logistics_events: 'read',
  },
  'stk-compliance': {
    head_ops: 'full', ceo: 'read', team_manager: 'none', coach_physio: 'none',
    finance: 'none', logistics_events: 'none',
  },
  'stk-reports': {
    head_ops: 'full', ceo: 'full', team_manager: 'none', coach_physio: 'none',
    finance: 'partial', logistics_events: 'none',
  },
};

export function getPageAccess(roleId, pageId) {
  return PAGE_ACCESS[pageId]?.[roleId] ?? 'none';
}

export function canAccessPage(roleId, pageId) {
  return getPageAccess(roleId, pageId) !== 'none';
}

export function canEditPage(roleId, pageId) {
  const a = getPageAccess(roleId, pageId);
  return a === 'full' || a === 'edit' || a === 'own';
}

export function isReadOnlyPage(roleId, pageId) {
  const a = getPageAccess(roleId, pageId);
  return a === 'read' || a === 'summary' || a === 'partial';
}

export function filterByTeam(items, role, teamFilter) {
  const roleConfig = ROLES[role];
  const scopeTeam = roleConfig?.assignedTeam || (teamFilter === 'All Teams' ? null : teamFilter);
  if (!scopeTeam) return items;
  return items.filter((item) => {
    const team = item.team || item.squad;
    if (!team) return true;
    return team === scopeTeam;
  });
}

/**
 * Sidebar allowlist per role — only pages required for that role's workflow.
 * head_ops uses full matrix access; other roles get a lean nav.
 */
export const ROLE_NAV_PAGES = {
  head_ops: null,
  ceo: [
    'dashboard',
    'ph-squad',
    'ph-profile',
    'ph-contracts',
    'ph-noc',
    'tours-calendar',
    'tours-detail',
    'mo-schedule',
    'mo-postmatch',
    'fin-tour-budget',
    'fin-actuals',
    'stk-directory',
    'stk-compliance',
    'stk-reports',
  ],
  team_manager: [
    'dashboard',
    'ph-squad',
    'ph-profile',
    'ph-availability',
    'ph-fitness',
    'tours-calendar',
    'tours-detail',
    'tours-docs',
    'mo-schedule',
    'mo-postmatch',
    'log-travel',
    'log-accommodation',
    'log-meals',
  ],
  coach_physio: [
    'dashboard',
    'ph-squad',
    'ph-profile',
    'ph-availability',
    'ph-fitness',
    'tours-calendar',
    'tours-detail',
    'mo-schedule',
  ],
  finance: [
    'dashboard',
    'ph-contracts',
    'ph-welfare',
    'fin-tour-budget',
    'fin-actuals',
    'fin-match-fees',
    'fin-vendors',
    'stk-reports',
  ],
  logistics_events: [
    'dashboard',
    'ph-profile',
    'tours-calendar',
    'mo-schedule',
    'mo-venue',
    'mo-officials',
    'mo-postmatch',
    'log-travel',
    'log-accommodation',
    'log-meals',
    'stk-directory',
  ],
};

export function isPageInSidebar(roleId, pageId) {
  const allowlist = ROLE_NAV_PAGES[roleId];
  if (allowlist === null || allowlist === undefined) {
    return canAccessPage(roleId, pageId);
  }
  return allowlist.includes(pageId) && canAccessPage(roleId, pageId);
}

export function getVisibleNav(roleId) {
  return NAV_MODULES.map((mod) => ({
    ...mod,
    pages: mod.pages.filter((p) => isPageInSidebar(roleId, p.id)),
  })).filter((mod) => mod.pages.length > 0);
}

export function getDefaultPage(roleId) {
  const allowlist = ROLE_NAV_PAGES[roleId];
  if (allowlist?.length) {
    const first = allowlist.find((id) => canAccessPage(roleId, id));
    if (first) return first;
  }
  return canAccessPage(roleId, 'dashboard') ? 'dashboard' : getVisibleNav(roleId)[0]?.pages[0]?.id ?? 'dashboard';
}

export function getAllowedPageIds(roleId) {
  const allowlist = ROLE_NAV_PAGES[roleId];
  if (allowlist === null || allowlist === undefined) {
    return Object.keys(PAGE_ACCESS).filter((id) => canAccessPage(roleId, id));
  }
  return allowlist.filter((id) => canAccessPage(roleId, id));
}
