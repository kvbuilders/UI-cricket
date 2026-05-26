// Malaysian Cricket Board — Operations mock data

export const squads = [
  { id: 'nm', name: 'National Men', abbr: 'NM', color: '#34d399', players: 22 },
  { id: 'nw', name: 'National Women', abbr: 'NW', color: '#a78bfa', players: 18 },
  { id: 'mm', name: 'Malaysia A Men', abbr: 'AM', color: '#38bdf8', players: 20 },
  { id: 'mw', name: 'Malaysia A Women', abbr: 'AW', color: '#fb923c', players: 16 },
];

export const players = [
  { id: 1, name: 'Ahmad Faiz', role: 'RHB Opener', squad: 'National Men', status: 'Available', age: 28, passportExpiry: '2028-03-15', contractValue: 85000, matchFee: 2500, diet: 'Halal', visa: 'Valid', flight: 'MH782 — Confirmed', hotel: 'Novotel KL — 412', injury: null, noc: null },
  { id: 2, name: 'Virandeep Singh', role: 'RHB Batter', squad: 'National Men', status: 'Available', age: 26, passportExpiry: '2027-11-20', contractValue: 72000, matchFee: 2200, diet: 'Vegetarian', visa: 'Valid', flight: 'MH782 — Confirmed', hotel: 'Novotel KL — 414', injury: null, noc: null },
  { id: 3, name: 'Syed Aziz', role: 'All-rounder', squad: 'National Men', status: 'Injured', age: 24, passportExpiry: '2029-01-08', contractValue: 65000, matchFee: 2000, diet: 'Halal', visa: 'Valid', flight: '—', hotel: '—', injury: 'Hamstring strain — Grade 2', noc: null },
  { id: 4, name: 'Sharvin Muniandy', role: 'Fast Bowler', squad: 'National Men', status: 'NOC Pending', age: 27, passportExpiry: '2026-08-30', contractValue: 78000, matchFee: 2400, diet: 'Halal', visa: 'Processing', flight: 'Pending', hotel: '—', injury: null, noc: 'Global T20 — Release pending' },
  { id: 5, name: 'Nur Dania Syuhada', role: 'LHB Opener', squad: 'National Women', status: 'Available', age: 22, passportExpiry: '2028-06-12', contractValue: 55000, matchFee: 1800, diet: 'Halal', visa: 'Valid', flight: 'AK512 — Confirmed', hotel: 'Hilton KL — 201', injury: null, noc: null },
  { id: 6, name: 'Mas Elysa', role: 'Spinner', squad: 'National Women', status: 'Injured', age: 25, passportExpiry: '2027-04-22', contractValue: 48000, matchFee: 1600, diet: 'Halal', visa: 'Valid', flight: '—', hotel: '—', injury: 'Shoulder impingement', noc: null },
  { id: 7, name: 'Wafiq Marican', role: 'Wicketkeeper', squad: 'Malaysia A Men', status: 'Available', age: 23, passportExpiry: '2028-09-01', contractValue: 42000, matchFee: 1200, diet: 'Halal', visa: 'Valid', flight: '—', hotel: '—', injury: null, noc: null },
  { id: 8, name: 'Elsa Zulkifli', role: 'All-rounder', squad: 'Malaysia A Women', status: 'NOC Pending', age: 21, passportExpiry: '2027-12-05', contractValue: 38000, matchFee: 1100, diet: 'Halal', visa: 'Valid', flight: '—', hotel: '—', injury: null, noc: 'State league — Weekend release' },
];

export const tours = [
  {
    id: 'th-2026',
    name: 'Thailand Bilateral Series',
    team: 'National Men',
    dates: '28 May – 5 Jun 2026',
    status: 'Active',
    budget: 185000,
    spent: 142000,
    checklist: [
      { item: 'Visa applications submitted', done: true },
      { item: 'Flights booked (MH + FD)', done: true },
      { item: 'Hotel block confirmed — AIT area', done: true },
      { item: 'Kit shipment dispatched', done: false },
      { item: 'Medical clearance — full squad', done: false },
      { item: 'Selection meeting completed', done: true },
    ],
    docs: ['Tour Authorisation Letter.pdf', 'Squad List v3.xlsx', 'Insurance Certificate.pdf'],
  },
  {
    id: 'acc-wt20',
    name: 'ACC Women\'s T20 Championship',
    team: 'National Women',
    dates: '5 – 15 Jun 2026',
    status: 'Planning',
    budget: 220000,
    spent: 45000,
    checklist: [
      { item: 'Host board MOU signed', done: true },
      { item: 'Venue booking — Bayuemas', done: true },
      { item: 'Umpire appointments', done: false },
      { item: 'Broadcast schedule with Astro', done: false },
    ],
    docs: ['Tournament Hosting Agreement.pdf'],
  },
  {
    id: 'cwc-q',
    name: 'ICC CWC Qualifier',
    team: 'National Men',
    dates: '18 Jun – 2 Jul 2026',
    status: 'Planning',
    budget: 450000,
    spent: 180000,
    checklist: [
      { item: 'Nepal visa bulk application', done: false },
      { item: 'Return flights Kathmandu', done: false },
      { item: 'Acclimatisation camp plan', done: true },
    ],
    docs: ['ICC Participation Agreement.pdf', 'Squad Nomination Draft.pdf'],
  },
];

export const fixtures = [
  { id: 1, date: '2026-05-18', match: 'Malaysia vs Singapore', team: 'National Men', venue: 'Kinrara Academy Oval', type: 'T20I', readiness: 92 },
  { id: 2, date: '2026-05-28', match: 'Malaysia vs Thailand (1st T20)', team: 'National Men', venue: 'AIT Ground, Bangkok', type: 'T20I', readiness: 68 },
  { id: 3, date: '2026-06-05', match: 'ACC Women\'s T20 — Opener', team: 'National Women', venue: 'Bayuemas Oval', type: 'T20', readiness: 75 },
  { id: 4, date: '2026-06-12', match: 'Malaysia vs Nepal', team: 'National Men', venue: 'Kinrara Academy Oval', type: 'ODI', readiness: 45 },
];

export const venueChecklists = [
  { match: 'Malaysia vs Singapore', date: '2026-05-18', items: [
    { task: 'Pitch preparation complete', status: 'Done' },
    { task: 'Dressing rooms stocked', status: 'Done' },
    { task: 'Umpires confirmed (2)', status: 'Done' },
    { task: 'Scorer & stat crew', status: 'In Progress' },
    { task: 'Broadcast compound ready', status: 'Pending' },
    { task: 'Medical room equipped', status: 'Done' },
  ]},
];

export const officials = [
  { name: 'Ramesh Menon', role: 'On-field Umpire', phone: '+60 12-345 6789', match: 'Malaysia vs Singapore' },
  { name: 'David Wong', role: 'On-field Umpire', phone: '+60 16-234 5678', match: 'Malaysia vs Singapore' },
  { name: 'Sarah Lim', role: 'Match Referee', phone: '+60 19-876 5432', match: 'Malaysia vs Singapore' },
];

export const injuries = [
  { player: 'Syed Aziz', squad: 'National Men', type: 'Hamstring strain', severity: 'Grade 2', returnDate: '2026-06-10', timeline: ['Day 1–3: Rest', 'Day 4–7: Light jog', 'Day 8–14: Bowling drills', 'Day 15+: Full training'] },
  { player: 'Mas Elysa', squad: 'National Women', type: 'Shoulder impingement', severity: 'Moderate', returnDate: '2026-05-25', timeline: ['Week 1: Physio + ice', 'Week 2: Range of motion', 'Week 3: Throwing progressions'] },
];

export const nocRequests = [
  { player: 'Sharvin Muniandy', league: 'Global T20 Malaysia', dates: '18–25 May', status: 'Pending', submitted: '2026-05-10' },
  { player: 'Elsa Zulkifli', league: 'Selangor Premier League', dates: 'Every Sat (Jun)', status: 'Under Review', submitted: '2026-05-12' },
];

export const welfarePayments = [
  { player: 'Ahmad Faiz', type: 'Tour allowance', amount: 1200, status: 'Processed', date: '2026-05-01' },
  { player: 'Syed Aziz', type: 'Injury support grant', amount: 800, status: 'Pending', date: '2026-05-14' },
];

export const travelCards = [
  { player: 'Ahmad Faiz', squad: 'National Men', flight: 'MH 782 KUL→BKK', pnr: 'X7K9P2', status: 'Confirmed', hotel: 'Novotel Sukhumvit — 1204', dietary: 'Halal', passportAlert: false },
  { player: 'Sharvin Muniandy', squad: 'National Men', flight: 'Pending', pnr: '—', status: 'Pending', hotel: '—', dietary: 'Halal', passportAlert: true },
];

export const accommodations = [
  { tour: 'Thailand Bilateral', hotel: 'Novotel Bangkok Sukhumvit', rooms: 14, confirmed: 12, checkIn: '2026-05-27', checkOut: '2026-06-05' },
  { tour: 'ACC Women\'s T20', hotel: 'Hilton Petaling Jaya', rooms: 10, confirmed: 10, checkIn: '2026-06-04', checkOut: '2026-06-16' },
];

export const mealPlans = [
  { tour: 'Thailand Bilateral', halal: 18, vegetarian: 2, glutenFree: 1, notes: 'Team dinner 28 May — halal restaurant TBD' },
];

export const budgetLines = [
  { tour: 'Thailand Bilateral', planned: 185000, actual: 142000, category: 'Travel & accommodation' },
  { tour: 'Thailand Bilateral', planned: 45000, actual: 38000, category: 'Equipment & kit' },
  { tour: 'ACC Women\'s T20', planned: 220000, actual: 45000, category: 'Hosting & venue' },
  { tour: 'ICC CWC Qualifier', planned: 450000, actual: 180000, category: 'Travel & accommodation' },
];

export const matchFees = [
  { match: 'Malaysia vs Singapore', date: '2026-05-18', players: 14, rate: 2500, status: 'Pending approval', total: 35000 },
  { match: 'Malaysia vs Thailand (1st)', date: '2026-05-28', players: 15, rate: 2500, status: 'Scheduled', total: 37500 },
];

export const vendors = [
  { vendor: 'Malaysia Airlines', amount: 42000, tour: 'Thailand Bilateral', status: 'Processed', requestedBy: 'Logistics' },
  { vendor: 'Sports Direct MY', amount: 18500, tour: 'Equipment', status: 'Pending', requestedBy: 'Team Manager' },
  { vendor: 'Kinrara Ground Services', amount: 12000, tour: 'ACC Women\'s T20', status: 'Overdue', requestedBy: 'Events' },
];

export const stakeholders = [
  { org: 'ICC', contact: 'Regional Development', email: 'dev@icc-cricket.com', type: 'Governing Body' },
  { org: 'ACC', contact: 'Tournament Director', email: 'events@asiancricket.org', type: 'Regional Body' },
  { org: 'Cricket Singapore', contact: 'Team Manager', email: 'ops@cric.sg', type: 'Visiting Board' },
  { org: 'Petronas (Sponsor)', contact: 'Brand Partnerships', email: 'sports@petronas.com', type: 'Sponsor' },
];

export const complianceItems = [
  { item: 'ICC Annual Membership Fee', due: '2026-06-01', status: 'Acquired', owner: 'Head of Ops' },
  { item: 'Anti-Doping Education — Squad completion', due: '2026-05-20', status: 'In Progress', owner: 'Compliance' },
  { item: 'MOM Annual Report', due: '2026-05-25', status: 'In Progress', owner: 'CEO Office' },
  { item: 'Player Insurance Renewal', due: '2026-06-10', status: 'In Progress', owner: 'Finance' },
];

export const notifications = [
  { id: 1, text: '3 contracts expiring within 60 days', type: 'urgent', action: 'ph-contracts' },
  { id: 2, text: 'Sharvin passport expires before Thailand tour', type: 'urgent', action: 'log-travel' },
  { id: 4, text: 'NOC request pending — Sharvin Muniandy', type: 'warning', action: 'ph-noc' },
  { id: 5, text: 'Vendor payment overdue — Kinrara Ground', type: 'urgent', action: 'fin-vendors' },
];

export const roleDashboardConfig = {
  head_ops: {
    kpis: [
      { title: 'Active Tours', value: '3', subtitle: '1 in progress', trend: 'Thailand live', icon: 'Plane', color: 'purple' },
      { title: 'Squad Available', value: '78%', subtitle: 'Across 4 teams', trend: '6 injured/NOC', icon: 'Users', color: 'green' },
      { title: 'Budget Burn', value: '64%', subtitle: 'MYR 1.92M / 3M', trend: 'On track', icon: 'Wallet', color: 'amber' },
      { title: 'Pending Actions', value: '14', subtitle: '4 urgent', trend: '↓2 vs last wk', icon: 'ClipboardList', color: 'pink', urgentCount: 4 },
      { title: 'Compliance Flags', value: '2', subtitle: 'Overdue items', trend: 'Action needed', icon: 'ShieldCheck', color: 'blue' },
    ],
  },
  ceo: {
    kpis: [
      { title: 'Squad Health', value: '78%', subtitle: 'All national squads', icon: 'Heart', color: 'green' },
      { title: 'Active Tours', value: '3', subtitle: 'Next: Thailand', icon: 'Plane', color: 'purple' },
      { title: 'Budget Summary', value: '64%', subtitle: 'FY utilisation', icon: 'Wallet', color: 'amber' },
      { title: 'Upcoming Fixtures', value: '8', subtitle: 'Next 30 days', icon: 'Calendar', color: 'blue' },
    ],
  },
  team_manager: {
    kpis: [
      { title: 'Squad Available', value: '18/22', subtitle: 'National Men', icon: 'Users', color: 'green' },
      { title: 'Tour Checklist', value: '67%', subtitle: 'Thailand series', icon: 'CheckSquare', color: 'purple' },
      { title: 'Visa Status', value: '14/15', subtitle: '1 processing', icon: 'FileCheck', color: 'amber' },
      { title: 'Next Match', value: '2d', subtitle: 'vs Singapore', icon: 'Calendar', color: 'blue' },
    ],
  },
  coach_physio: {
    kpis: [
      { title: 'Fit to Play', value: '18', subtitle: 'National Men', icon: 'Activity', color: 'green' },
      { title: 'Active Injuries', value: '2', subtitle: '1 returning soon', icon: 'Bandage', color: 'pink' },
      { title: 'NOC / Unavailable', value: '2', subtitle: 'Selection impact', icon: 'UserX', color: 'amber' },
      { title: 'Next Selection', value: '28 May', subtitle: 'Thailand tour', icon: 'Calendar', color: 'blue' },
    ],
  },
  finance: {
    kpis: [
      { title: 'Tour Budgets Active', value: '4', subtitle: 'MYR 855K allocated', icon: 'PieChart', color: 'purple' },
      { title: 'Pending Payments', value: '3', subtitle: 'MYR 72.5K', icon: 'Clock', color: 'amber' },
      { title: 'Match Fees Due', value: '2', subtitle: 'MYR 72.5K', icon: 'Receipt', color: 'blue' },
      { title: 'Overdue Vendors', value: '1', subtitle: 'Kinrara Ground', icon: 'AlertTriangle', color: 'pink', urgentCount: 1 },
    ],
  },
  logistics_events: {
    kpis: [
      { title: 'Travel Confirmed', value: '12/15', subtitle: 'Thailand tour', icon: 'Plane', color: 'green' },
      { title: 'Venue Readiness', value: '92%', subtitle: 'Singapore match', icon: 'MapPin', color: 'purple' },
      { title: 'Upcoming Events', value: '4', subtitle: 'This month', icon: 'Calendar', color: 'blue' },
      { title: 'Passport Alerts', value: '1', subtitle: 'Sharvin Muniandy', icon: 'AlertTriangle', color: 'pink', urgentCount: 1 },
    ],
  },
};

export const actionItemsByRole = {
  head_ops: [
    { task: 'Approve NOC — Sharvin Muniandy', urgency: 'Urgent', page: 'ph-noc' },
    { task: 'Review contract renewals (3 players)', urgency: 'Urgent', page: 'ph-contracts' },
    { task: 'Sign off Thailand tour budget variance', urgency: 'This Week', page: 'fin-actuals' },
  ],
  team_manager: [
    { task: 'Confirm kit shipment for Thailand', urgency: 'Urgent', page: 'tours-detail' },
    { task: 'Update room allocation — Bangkok', urgency: 'This Week', page: 'log-accommodation' },
    { task: 'Submit team sheet — Singapore', urgency: 'Urgent', page: 'mo-schedule' },
  ],
  coach_physio: [
    { task: 'Update Syed Aziz RTP timeline', urgency: 'Urgent', page: 'ph-fitness' },
    { task: 'Fitness clearance for Thailand squad', urgency: 'This Week', page: 'ph-fitness' },
  ],
  finance: [
    { task: 'Process match fees — Singapore T20I', urgency: 'Urgent', page: 'fin-match-fees' },
    { task: 'Approve Sports Direct invoice', urgency: 'This Week', page: 'fin-vendors' },
  ],
  logistics_events: [
    { task: 'Resolve passport alert — Sharvin', urgency: 'Urgent', page: 'log-travel' },
    { task: 'Venue checklist — broadcast compound', urgency: 'Urgent', page: 'mo-venue' },
  ],
};
