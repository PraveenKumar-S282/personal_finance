import React from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  PieChart,
  Settings,
  HelpCircle,
  X,
  User,
  ShieldCheck,
  Eye,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Role } from '../types';

const Sidebar: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const { role, setRole, activeTab, setActiveTab } = useApp();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' as const },
    { icon: ArrowLeftRight, label: 'Transactions', id: 'transactions' as const },
    { icon: PieChart, label: 'Analytics', id: 'analytics' as const },
    { icon: Settings, label: 'Settings', id: 'settings' as const },
  ];

  const handleNavClick = (id: 'dashboard' | 'transactions') => {
    setActiveTab(id);
    if (onClose) onClose();
  };

  return (
    <div className="h-full flex flex-col p-5">
      {/* Sidebar Navigation */}
      <div className="mb-4 lg:hidden">
        <button onClick={onClose} className="p-2 hover:bg-accent/60 rounded-xl transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Role Panel */}
      <div className="mb-7 p-4 rounded-2xl bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border border-violet-200/60 dark:border-violet-800/30">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/40">
            {role === 'admin'
              ? <ShieldCheck className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              : <Eye className="w-4 h-4 text-violet-600 dark:text-violet-400" />}
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-violet-300">Role</span>
        </div>
        <select
          value={role}
          onChange={(e) => (e.target.value as Role) && (setRole as any)(e.target.value)}
          className="w-full bg-white/80 dark:bg-card border border-violet-200/80 dark:border-border rounded-xl px-3 py-2.5 text-sm font-semibold focus:ring-2 focus:ring-violet-500 focus:outline-none transition-all shadow-sm"
        >
          <option value="admin">Administrator</option>
          <option value="viewer">Viewer (Read Only)</option>
        </select>
        <p className="text-xs text-muted-foreground mt-2.5 leading-snug">
          {role === 'admin'
            ? '✦ Full access: create, edit & delete'
            : '◎ Read-only access to all dashboards'}
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground px-4 mb-3">Menu</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id as any)}
            className={`
              w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-200 group text-left
              ${item.id === activeTab
                ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25'
                : 'hover:bg-accent/70 text-muted-foreground hover:text-foreground'}
            `}
          >
            <item.icon className={`w-5 h-5 flex-shrink-0 ${item.id === activeTab ? 'text-white' : 'group-hover:text-violet-500 transition-colors'}`} />
            <span className="font-semibold text-[0.95rem]">{item.label}</span>
            {item.id === activeTab && <Sparkles className="w-3.5 h-3.5 ml-auto text-violet-200 opacity-70" />}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-6 pt-5 border-t border-border/60 space-y-1">
        <button className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl hover:bg-accent/70 text-muted-foreground hover:text-foreground transition-all group">
          <HelpCircle className="w-5 h-5 group-hover:text-violet-500 transition-colors" />
          <span className="font-semibold text-[0.95rem]">Help & Support</span>
        </button>
        <button className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl hover:bg-accent/70 text-muted-foreground hover:text-foreground transition-all group">
          <User className="w-5 h-5 group-hover:text-violet-500 transition-colors" />
          <span className="font-semibold text-[0.95rem]">Account</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
