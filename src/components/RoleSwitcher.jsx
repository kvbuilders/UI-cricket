import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, UserCog } from 'lucide-react';
import { ROLES } from '../config/rbac';
import { useRole } from '../context/RoleContext';

const RoleSwitcher = () => {
  const { roleId, setRoleId, role } = useRole();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        className="role-switch-trigger w-full"
        onClick={() => setOpen(!open)}
      >
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
          style={{ background: role?.color || '#7c6cf0' }}
        >
          {role?.initials}
        </div>
        <div className="flex-1 text-left min-w-0">
          <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{role?.shortLabel}</p>
          <p className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>Demo role</p>
        </div>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} style={{ color: 'var(--text-muted)' }} />
      </button>

      {open && (
        <div className="role-dropdown">
          <div className="px-3 py-2 border-b flex items-center gap-2" style={{ borderColor: 'var(--glass-border)' }}>
            <UserCog className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Switch demo role</span>
          </div>
          {Object.values(ROLES).map((r) => (
            <button
              key={r.id}
              type="button"
              className={`role-option ${roleId === r.id ? 'active' : ''}`}
              onClick={() => { setRoleId(r.id); setOpen(false); }}
            >
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold text-white" style={{ background: r.color }}>
                {r.initials}
              </div>
              <div className="text-left min-w-0">
                <p className="text-xs font-semibold truncate">{r.label}</p>
                <p className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>{r.description}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default RoleSwitcher;
