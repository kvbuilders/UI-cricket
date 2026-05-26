import React from 'react';
import { ArrowLeft, Lock, Pencil } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useRole } from '../context/RoleContext';
import TeamFilterBar from './TeamFilterBar';

const PageShell = ({
  pageId,
  title,
  subtitle,
  icon = 'FileText',
  onBack,
  backTo = 'dashboard',
  onNavigate,
  children,
  actions,
}) => {
  const { canEdit, getAccess, role } = useRole();
  const Icon = Icons[icon] || Icons.FileText;
  const access = getAccess(pageId);
  const editable = canEdit(pageId);
  const readOnly = access === 'read' || access === 'summary';

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 overflow-hidden page-enter">
      <header className="flex flex-col gap-3 shrink-0 mb-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 min-w-0">
            {onNavigate && (
              <button type="button" onClick={() => onNavigate(backTo)} className="back-btn shrink-0">
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            )}
            <div className="min-w-0">
              <h2 className="page-title flex items-center gap-2 flex-wrap">
                <Icon className="w-5 h-5 shrink-0" style={{ color: role?.color || '#7c6cf0' }} />
                {title}
              </h2>
              <p className="page-subtitle">{subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {readOnly && (
              <span className="access-badge read-only">
                <Lock className="w-3 h-3" /> Read only
              </span>
            )}
            {editable && (
              <span className="access-badge editable">
                <Pencil className="w-3 h-3" /> Can edit
              </span>
            )}
            {access === 'partial' && (
              <span className="access-badge partial">Limited fields</span>
            )}
            {access === 'summary' && (
              <span className="access-badge partial">Summary view</span>
            )}
            {actions}
          </div>
        </div>
        <TeamFilterBar />
      </header>
      <div className="flex-1 min-h-0 overflow-hidden flex flex-col">{children}</div>
    </div>
  );
};

export default PageShell;
