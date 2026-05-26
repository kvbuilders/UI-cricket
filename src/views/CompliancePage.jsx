import React from 'react';
import { ArrowLeft, ShieldCheck, Upload, FileText, MoreVertical, Search } from 'lucide-react';
import { complianceData } from '../data/mockData';

const statusPill = (s) => {
  if (s === 'Acquired') return 'pill pill-acquired';
  if (s === 'In Progress') return 'pill pill-progress';
  if (s === 'Overdue') return 'pill pill-overdue';
  return 'pill pill-pending';
};

const formatDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const dotColor = (s) => s === 'Acquired' ? '#00d68f' : s === 'Overdue' ? '#ff6b6b' : '#ffb547';

const CompliancePage = ({ onNavigate }) => {
  const acquired = complianceData.filter(c => c.status === 'Acquired').length;
  const overdue = complianceData.filter(c => c.status === 'Overdue').length;
  const inProgress = complianceData.filter(c => c.status === 'In Progress').length;

  return (
    <div className="h-full flex flex-col p-6 lg:p-8 overflow-hidden page-enter">
      <header className="flex items-center justify-between shrink-0 mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('dashboard')} className="back-btn"><ArrowLeft className="w-4.5 h-4.5" /> Back</button>
          <div>
            <h2 className="page-title flex items-center gap-2"><ShieldCheck className="w-6 h-6" style={{ color: '#a78bfa' }} /> Compliance & Stakeholders</h2>
            <p className="page-subtitle text-sm">Manage stakeholder deliverables and upload required documents</p>
          </div>
        </div>

        <div className="flex gap-3 items-center">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <span className="text-xs font-bold text-emerald-500">{acquired} Acquired</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <span className="text-xs font-bold text-amber-500">{inProgress} In Progress</span>
          </div>
          {overdue > 0 && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/20">
              <span className="text-xs font-bold text-rose-500">{overdue} Overdue</span>
            </div>
          )}
        </div>
      </header>

      {/* Toolbar */}
      <div className="flex justify-between items-center mb-4 shrink-0">
         <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text" placeholder="Search compliance items..."
              className="pl-9 pr-4 py-2 rounded-lg text-xs font-medium w-64 bg-card border border-glass text-primary focus:border-violet-500/50 outline-none transition-all"
            />
         </div>
         <button className="px-4 py-2 rounded-lg text-xs font-bold bg-violet-500 text-white hover:bg-violet-600 transition-all flex items-center gap-2 shadow-lg shadow-violet-500/20">
           <ShieldCheck className="w-4 h-4" /> Add New Item
         </button>
      </div>

      <div className="flex-1 min-h-0 glass-scroll overflow-y-auto pr-2">
        <div className="glass-card overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-glass bg-card/50">
                <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider w-8"></th>
                <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider">Deliverable Item</th>
                <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider">Due Date</th>
                <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider">Documents</th>
                <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {complianceData.map((item, idx) => (
                <tr key={idx} className="border-b border-glass hover:bg-card-hover transition-all group">
                  <td className="p-4 text-center">
                    <div className="w-2.5 h-2.5 rounded-full mx-auto" style={{ background: dotColor(item.status), boxShadow: item.status === 'Overdue' ? `0 0 10px ${dotColor(item.status)}80` : 'none' }} />
                  </td>
                  <td className="p-4">
                    <h3 className="text-sm font-bold text-primary">{item.item}</h3>
                    <p className="text-xs text-muted mt-1">Ref ID: CMP-{2000 + idx}</p>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-medium text-secondary">{formatDate(item.dueDate)}</span>
                  </td>
                  <td className="p-4">
                    <span className={statusPill(item.status)}>{item.status}</span>
                  </td>
                  <td className="p-4">
                    {item.status === 'Acquired' ? (
                       <div className="flex items-center gap-2">
                         <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-500">
                           <FileText className="w-4 h-4" />
                         </div>
                         <span className="text-xs font-semibold text-emerald-500 hover:underline cursor-pointer">View Docs</span>
                       </div>
                    ) : (
                      <span className="text-xs font-medium text-muted">Awaiting Upload</span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="px-3 py-1.5 rounded-md border border-glass text-xs font-semibold text-secondary hover:text-violet-500 hover:border-violet-500/30 hover:bg-violet-500/10 transition-all flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" /> Upload
                      </button>
                      <button className="p-1.5 text-muted hover:text-primary transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompliancePage;
