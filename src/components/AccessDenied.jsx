import React from 'react';
import { ShieldOff, Mail } from 'lucide-react';
import { useRole } from '../context/RoleContext';

const AccessDenied = ({ pageLabel }) => {
  const { role } = useRole();

  return (
    <div className="h-full flex items-center justify-center p-8 page-enter">
      <div className="glass-card max-w-md w-full p-8 text-center">
        <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'rgba(255,107,107,0.12)' }}>
          <ShieldOff className="w-7 h-7" style={{ color: 'var(--status-urgent)' }} />
        </div>
        <h2 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Access restricted</h2>
        <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>
          Your role <strong>{role?.label}</strong> does not have access to
          {pageLabel ? ` "${pageLabel}"` : ' this page'}.
        </p>
        <p className="text-xs mb-6" style={{ color: 'var(--text-muted)' }}>
          Contact the Head of Cricket Operations to request access.
        </p>
        <div className="flex items-center justify-center gap-2 text-xs font-medium px-4 py-2.5 rounded-xl" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}>
          <Mail className="w-4 h-4" />
          ops@malaysiancricket.org
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;
