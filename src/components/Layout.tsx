import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Sun, Moon, Bell, Menu } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen flex mesh-bg text-foreground transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar — fixed on desktop, off-canvas on mobile */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 glass border-r border-border/60 transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar onClose={() => setIsSidebarOpen(false)} />
      </aside>

      {/* Main Content — offset on desktop, full width on mobile */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden lg:ml-72 transition-all duration-300">

        <header
          className="border-b border-border/60 flex items-center justify-between px-5 lg:px-8 glass sticky top-0 z-30"
          style={{ height: '68px' }}
        >
          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 lg:hidden hover:bg-accent/60 rounded-xl transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* FinancePro Headline */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <span className="text-white font-black text-lg">₹</span>
            </div>
            <div className="hidden sm:block">
              <h2 className="text-2xl font-black gradient-text leading-none">FinancePro</h2>
              <p className="text-xs text-muted-foreground font-medium mt-0.5">Asset Tracker</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notification bell */}
            <button
              className="relative p-2.5 hover:bg-accent/60 rounded-xl transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500 pulse-glow" />
            </button>

            {/* Dark mode */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 hover:bg-accent/60 rounded-xl transition-colors"
              title="Toggle Dark Mode"
            >
              {isDarkMode
                ? <Sun className="w-5 h-5 text-yellow-400" />
                : <Moon className="w-5 h-5 text-slate-500" />}
            </button>

            {/* Divider + Avatar */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-border/60 ml-1">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-violet-500/25">
                PK
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-bold leading-none">Praveen Kumar</p>
                <p className="text-xs text-muted-foreground mt-0.5">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 animate-page">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
