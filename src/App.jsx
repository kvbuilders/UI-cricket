import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { RoleProvider, useRole } from './context/RoleContext';
import Sidebar from './components/Sidebar';
import { PageRouter } from './views/pageRegistry.jsx';
import { isPageInSidebar, getDefaultPage } from './config/rbac';

function AppContent() {
  const { roleId, canNavigate } = useRole();
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    setActivePage((current) =>
      isPageInSidebar(roleId, current) ? current : getDefaultPage(roleId)
    );
  }, [roleId]);

  const handleNavigate = (pageId) => {
    if (canNavigate(pageId)) setActivePage(pageId);
  };

  return (
    <div className="h-full flex overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={handleNavigate} />
      <main className="flex-1 min-w-0 overflow-hidden">
        <PageRouter pageId={activePage} onNavigate={handleNavigate} canAccess={canNavigate} />
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <RoleProvider>
        <AppContent />
      </RoleProvider>
    </ThemeProvider>
  );
}

export default App;
