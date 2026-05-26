// ─── Cricket Video Analysis Dashboard — Mock Data (Malaysian Context) ───

export const kpiStats = [
  {
    title: "Active Hours",
    value: "342",
    subtitle: "This month",
    trend: "+18%",
    icon: "Clock",
    color: "purple",
  },
  {
    title: "Players Tracked",
    value: "128",
    subtitle: "All squads",
    trend: "+12 new",
    icon: "Users",
    color: "blue",
  },
  {
    title: "Upcoming Fixtures",
    value: "8",
    subtitle: "Next 30 days",
    trend: "3 this week",
    icon: "Calendar",
    color: "green",
  },
  {
    title: "Budget Utilised",
    value: "64%",
    subtitle: "MYR 1.92M / 3M",
    trend: "On track",
    icon: "Wallet",
    color: "amber",
  },
  {
    title: "Action Items",
    value: "14",
    subtitle: "3 urgent",
    trend: "↓2 vs last wk",
    icon: "ClipboardList",
    urgentCount: 3,
    color: "pink",
  },
];

// ─── Team Readiness ───
export const teamReadinessData = [
  {
    squad: "National Men",
    abbr: "NM",
    color: "#34d399",
    metrics: [
      { name: "Posture Analysis", completed: 18, total: 22, status: "In Progress" },
      { name: "Fitness Testing", completed: 22, total: 22, status: "Done" },
      { name: "Video Analysis", completed: 15, total: 20, status: "In Progress" },
      { name: "Tactical Briefings", completed: 8, total: 8, status: "Done" },
    ],
  },
  {
    squad: "National Women",
    abbr: "NW",
    color: "#a78bfa",
    metrics: [
      { name: "Posture Analysis", completed: 14, total: 18, status: "In Progress" },
      { name: "Fitness Testing", completed: 18, total: 18, status: "Done" },
      { name: "Video Analysis", completed: 10, total: 16, status: "In Progress" },
      { name: "Tactical Briefings", completed: 5, total: 6, status: "Pending" },
    ],
  },
  {
    squad: "Malaysia Men",
    abbr: "MM",
    color: "#38bdf8",
    metrics: [
      { name: "Posture Analysis", completed: 20, total: 20, status: "Done" },
      { name: "Fitness Testing", completed: 16, total: 20, status: "In Progress" },
      { name: "Video Analysis", completed: 12, total: 18, status: "In Progress" },
      { name: "Tactical Briefings", completed: 6, total: 6, status: "Done" },
    ],
  },
  {
    squad: "Malaysia Women",
    abbr: "MW",
    color: "#fb923c",
    metrics: [
      { name: "Posture Analysis", completed: 8, total: 15, status: "Pending" },
      { name: "Fitness Testing", completed: 10, total: 15, status: "In Progress" },
      { name: "Video Analysis", completed: 6, total: 14, status: "Pending" },
      { name: "Tactical Briefings", completed: 2, total: 5, status: "Pending" },
    ],
  },
];

// ─── Upcoming Fixtures & Events ───
export const upcomingFixtures = [
  { id: 1, date: "2026-05-18", name: "Malaysia vs Singapore", type: "Home", venue: "Kinrara Academy Oval, KL", venueReady: true },
  { id: 2, date: "2026-05-22", name: "National Training Camp", type: "Camp", venue: "UKM Cricket Ground", venueReady: true },
  { id: 3, date: "2026-05-28", name: "Malaysia vs Thailand", type: "Away", venue: "AIT Ground, Bangkok", venueReady: false },
  { id: 4, date: "2026-06-05", name: "ACC Women's T20", type: "Home", venue: "Bayuemas Oval, Klang", venueReady: true },
  { id: 5, date: "2026-06-12", name: "Malaysia vs Nepal", type: "Home", venue: "Kinrara Academy Oval, KL", venueReady: false },
  { id: 6, date: "2026-06-20", name: "ICC CWC Qualifier", type: "Away", venue: "TU Ground, Kathmandu", venueReady: true },
];

// ─── Player Availability ───
export const playerAvailability = [
  { name: "Ahmad Faiz", squad: "National Men", status: "Available" },
  { name: "Virandeep Singh", squad: "National Men", status: "Available" },
  { name: "Syed Aziz", squad: "National Men", status: "Injured" },
  { name: "Anwar Rahman", squad: "National Men", status: "Available" },
  { name: "Sharvin Muniandy", squad: "National Men", status: "NOC Pending" },
  { name: "Muhammad Syazrul", squad: "National Men", status: "Available" },
  { name: "Wafiq Marican", squad: "Malaysia Men", status: "Available" },
  { name: "Dhivendran Mogan", squad: "Malaysia Men", status: "Available" },
  { name: "Ainul Haqqim", squad: "Malaysia Men", status: "League NOC" },
  { name: "Fitri Sham", squad: "Malaysia Men", status: "Available" },
  { name: "Nur Dania Syuhada", squad: "National Women", status: "Available" },
  { name: "Wan Julia", squad: "National Women", status: "Available" },
  { name: "Mas Elysa", squad: "National Women", status: "Injured" },
  { name: "Aina Sofiya", squad: "Malaysia Women", status: "Available" },
  { name: "Elsa Zulkifli", squad: "Malaysia Women", status: "NOC Pending" },
  { name: "Nurul Ain", squad: "Malaysia Women", status: "Available" },
];

// ─── Budget Tracker (MYR) ───
export const budgetData = [
  { name: "National Men", spent: 520000, total: 800000 },
  { name: "National Women", spent: 310000, total: 500000 },
  { name: "Malaysia Men", spent: 380000, total: 600000 },
  { name: "Malaysia Women", spent: 245000, total: 400000 },
  { name: "ICC CWC Qualifier", spent: 180000, total: 350000 },
  { name: "ACC Women's T20", spent: 95000, total: 200000 },
  { name: "Equipment & Tech", spent: 190000, total: 150000 },
];

// ─── Compliance & Stakeholder Tracker ───
export const complianceData = [
  { item: "ICC Annual Membership Fee", dueDate: "2026-06-01", status: "Acquired" },
  { item: "Anti-Doping Education Program", dueDate: "2026-05-20", status: "In Progress" },
  { item: "MOM Annual Report Submission", dueDate: "2026-05-25", status: "In Progress" },
  { item: "Sponsor Deliverables — Petronas", dueDate: "2026-05-15", status: "Overdue" },
  { item: "Player Insurance Renewal", dueDate: "2026-06-10", status: "In Progress" },
  { item: "Venue Safety Audit — Kinrara", dueDate: "2026-05-30", status: "Acquired" },
  { item: "Broadcast Rights — Astro", dueDate: "2026-05-14", status: "Overdue" },
];

// ─── Open Action Items ───
export const actionItems = [
  { id: 1, task: "Submit visa applications for Thailand tour", urgency: "Urgent", dueDate: "2026-05-16", linkedEvent: "Malaysia vs Thailand" },
  { id: 2, task: "Confirm hotel block — Bangkok", urgency: "Urgent", dueDate: "2026-05-17", linkedEvent: "Malaysia vs Thailand" },
  { id: 3, task: "Upload video analysis — Singapore match prep", urgency: "Urgent", dueDate: "2026-05-15", linkedEvent: "Malaysia vs Singapore" },
  { id: 4, task: "Process NOC for Sharvin — league release", urgency: "Urgent", dueDate: "2026-05-16", linkedEvent: "Malaysia vs Singapore" },
  { id: 5, task: "Arrange physiotherapy sessions for squad", urgency: "This Week", dueDate: "2026-05-19", linkedEvent: "Training Camp" },
  { id: 6, task: "Review tactical briefing slides", urgency: "This Week", dueDate: "2026-05-20", linkedEvent: "Training Camp" },
  { id: 7, task: "Coordinate with Kinrara ground staff", urgency: "This Week", dueDate: "2026-05-21", linkedEvent: "Malaysia vs Singapore" },
  { id: 8, task: "Finalize broadcast schedule with Astro", urgency: "This Week", dueDate: "2026-05-22", linkedEvent: "Malaysia vs Singapore" },
  { id: 9, task: "Order replacement kit — Women's team", urgency: "Scheduled", dueDate: "2026-05-28", linkedEvent: "ACC Women's T20" },
  { id: 10, task: "Book return flights — Kathmandu", urgency: "Scheduled", dueDate: "2026-06-05", linkedEvent: "ICC CWC Qualifier" },
];