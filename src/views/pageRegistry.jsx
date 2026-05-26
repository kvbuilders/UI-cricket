import RoleDashboard from './RoleDashboard';
import AccessDenied from '../components/AccessDenied';
import { NAV_MODULES } from '../config/rbac';
import {
  SquadOverviewPage, PlayerProfilePage, AvailabilityPage, FitnessPage,
  ContractsPage, NocPage, WelfarePage,
} from './modules/PlayerHubPages';
import { ToursCalendarPage, ToursDetailPage, ToursDocsPage } from './modules/ToursPages';
import { MatchSchedulePage, VenueChecklistPage, OfficialsPage, PostMatchPage } from './modules/MatchOpsPages';
import { TravelTrackerPage, AccommodationPage, MealsPage } from './modules/LogisticsPages';
import { TourBudgetPage, BudgetActualsPage, MatchFeesPage, VendorsPage } from './modules/FinancePages';
import { StakeholderDirectoryPage, CompliancePage, ReportsPage } from './modules/StakeholderPages';

const PAGE_COMPONENTS = {
  dashboard: RoleDashboard,
  'ph-squad': SquadOverviewPage,
  'ph-profile': PlayerProfilePage,
  'ph-availability': AvailabilityPage,
  'ph-fitness': FitnessPage,
  'ph-contracts': ContractsPage,
  'ph-noc': NocPage,
  'ph-welfare': WelfarePage,
  'tours-calendar': ToursCalendarPage,
  'tours-detail': ToursDetailPage,
  'tours-docs': ToursDocsPage,
  'mo-schedule': MatchSchedulePage,
  'mo-venue': VenueChecklistPage,
  'mo-officials': OfficialsPage,
  'mo-postmatch': PostMatchPage,
  'log-travel': TravelTrackerPage,
  'log-accommodation': AccommodationPage,
  'log-meals': MealsPage,
  'fin-tour-budget': TourBudgetPage,
  'fin-actuals': BudgetActualsPage,
  'fin-match-fees': MatchFeesPage,
  'fin-vendors': VendorsPage,
  'stk-directory': StakeholderDirectoryPage,
  'stk-compliance': CompliancePage,
  'stk-reports': ReportsPage,
};

export function getPageLabel(pageId) {
  for (const mod of NAV_MODULES) {
    const page = mod.pages.find((p) => p.id === pageId);
    if (page) return page.label;
  }
  return pageId;
}

export function PageRouter({ pageId, onNavigate, canAccess }) {
  if (!canAccess(pageId)) {
    return <AccessDenied pageLabel={getPageLabel(pageId)} />;
  }
  const Component = PAGE_COMPONENTS[pageId];
  if (!Component) return <AccessDenied pageLabel={getPageLabel(pageId)} />;
  return <Component onNavigate={onNavigate} />;
}
