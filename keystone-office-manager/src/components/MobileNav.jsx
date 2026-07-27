import React from 'react';

export default function MobileNav({ currentTab, setCurrentTab }) {
  const items = [
    { id: 'dashboard', label: 'Home', icon: 'dashboard' },
    { id: 'departments', label: 'Depts', icon: 'domain' },
    { id: 'leaves', label: 'Leaves', icon: 'event_busy' },
    { id: 'rooms', label: 'Rooms', icon: 'calendar_month' },
    { id: 'settings', label: 'Settings', icon: 'settings' }
  ];

  return (
    <nav class="md:hidden fixed bottom-0 w-full flex justify-around items-center h-16 bg-surface dark:bg-slate-900 border-t border-outline-variant dark:border-slate-800 px-2 z-50 shadow-lg">
      {items.map(item => {
        const active = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setCurrentTab(item.id)}
            class={`flex flex-col items-center justify-center px-3 py-1 ${
              active ? 'text-primary dark:text-sky-400 font-bold' : 'text-on-surface-variant dark:text-slate-400'
            }`}
          >
            <span class="material-symbols-outlined text-xl">{item.icon}</span>
            <span class="font-body text-[10px]">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
