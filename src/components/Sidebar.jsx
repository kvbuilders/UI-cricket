import React, { useState, useEffect, useMemo } from 'react';
import * as Icons from 'lucide-react';
import { useRole } from '../context/RoleContext';
import { getVisibleNav } from '../config/rbac';
import RoleSwitcher from './RoleSwitcher';
import { Video } from 'lucide-react';

const Sidebar = ({ activePage, onNavigate }) => {
  const { roleId } = useRole();
  const modules = useMemo(() => getVisibleNav(roleId), [roleId]);
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    setExpanded({});
  }, [roleId]);

  const toggleModule = (modId) => {
    setExpanded((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const isPageActive = (pageId) => activePage === pageId;
  const isModuleActive = (mod) => mod.pages.some((p) => p.id === activePage);

  return (
    <aside className="sidebar" id="main-sidebar">
      <div className="flex items-center gap-2.5 px-3 mb-6">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-gradient)' }}>
          <Video className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-extrabold" style={{ color: 'var(--text-primary)' }}>CricketHQ</h1>
          <p className="text-[9px] font-medium" style={{ color: 'var(--text-muted)' }}>Role-based demo</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto glass-scroll min-h-0 pr-1">
        {modules.map((mod) => {
          const Icon = Icons[mod.icon] || Icons.Folder;
          const isSingle = mod.pages.length === 1;
          const open = expanded[mod.id] ?? isModuleActive(mod);

          if (isSingle) {
            const page = mod.pages[0];
            return (
              <div
                key={page.id}
                className={`sidebar-item ${isPageActive(page.id) ? 'active' : ''}`}
                onClick={() => onNavigate(page.id)}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span>{mod.label}</span>
              </div>
            );
          }

          return (
            <div key={mod.id} className="mb-1">
              <div
                className={`sidebar-item ${isModuleActive(mod) ? 'active' : ''}`}
                onClick={() => toggleModule(mod.id)}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span className="flex-1">{mod.label}</span>
                <Icons.ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
              </div>
              {open && (
                <div className="ml-4 mt-0.5 space-y-0.5 border-l pl-2" style={{ borderColor: 'var(--glass-border)' }}>
                  {mod.pages.map((page) => (
                    <div
                      key={page.id}
                      className={`sidebar-subitem ${isPageActive(page.id) ? 'active' : ''}`}
                      onClick={() => onNavigate(page.id)}
                    >
                      {page.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="pt-4 border-t shrink-0" style={{ borderColor: 'var(--glass-border)' }}>
        <RoleSwitcher />
      </div>
    </aside>
  );
};

export default Sidebar;
