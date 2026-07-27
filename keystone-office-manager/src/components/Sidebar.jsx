import React from 'react';

export default function Sidebar({ currentTab, setCurrentTab, pendingLeavesCount, isDarkMode, toggleTheme }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'departments', label: 'Departments', icon: 'domain' },
    { id: 'leaves', label: 'Leave Requests', icon: 'event_busy', badge: pendingLeavesCount },
    { id: 'rooms', label: 'Room Booking', icon: 'calendar_month' },
    { id: 'settings', label: 'Settings', icon: 'settings' }
  ];

  return (
    <aside class="hidden md:flex flex-col h-full w-80 bg-surface dark:bg-[#0d1626] border-r border-outline-variant dark:border-slate-800 py-6 z-50 transition-colors duration-300">
      {/* Brand Header */}
      <div class="px-6 mb-6">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-primary-container dark:bg-sky-500/20 flex items-center justify-center text-on-primary dark:text-sky-400 shadow-sm">
            <span class="material-symbols-outlined text-2xl">grid_view</span>
          </div>
          <div>
            <h2 class="font-headline text-lg font-bold text-primary dark:text-white tracking-tight">Keystone Office</h2>
            <p class="font-body text-xs text-on-surface-variant dark:text-slate-400">Enterprise Manager</p>
          </div>
        </div>
      </div>

      {/* Admin Profile */}
      <div class="mx-4 p-3 bg-surface-container-low dark:bg-slate-900/60 rounded-xl border border-outline-variant/50 dark:border-slate-800 flex items-center mb-6">
        <div class="relative">
          <img class="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20 dark:ring-sky-400/30" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250" alt="Admin Avatar" />
          <span class="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
        </div>
        <div class="ml-3 overflow-hidden">
          <p class="font-body text-sm font-semibold text-primary dark:text-white truncate">Keystone Admin</p>
          <p class="text-[10px] font-bold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">Enterprise Admin</p>
        </div>
      </div>

      {/* Navigation */}
      <nav class="flex-1 px-3 space-y-1">
        {navItems.map(item => {
          const active = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              class={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-left font-body text-sm font-medium transition-all duration-200 ${
                active
                  ? 'bg-secondary-container dark:bg-sky-950/60 text-on-secondary-container dark:text-sky-300'
                  : 'text-on-surface-variant dark:text-slate-300 hover:bg-surface-container-high dark:hover:bg-slate-800'
              }`}
            >
              <span class="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span class="ml-auto bg-error text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div class="px-6 mt-auto pt-4 border-t border-outline-variant dark:border-slate-800 flex items-center justify-between">
        <p class="font-code text-xs text-outline dark:text-slate-500">v2.4.0 • Enterprise</p>
        <button
          onClick={toggleTheme}
          class="p-2 rounded-full hover:bg-surface-container-high dark:hover:bg-slate-800 text-on-surface-variant dark:text-slate-300 transition-colors"
          title="Toggle Dark/Light Theme"
        >
          <span class="material-symbols-outlined text-lg">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </div>
    </aside>
  );
}
