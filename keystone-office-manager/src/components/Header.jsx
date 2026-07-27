import React, { useState } from 'react';

export default function Header({ pageTitle, searchQuery, setSearchQuery, notifications, onMarkAllRead, showToast }) {
  const [showNotif, setShowNotif] = useState(false);

  return (
    <header class="flex justify-between items-center w-full px-6 h-16 bg-surface dark:bg-[#0d1626] border-b border-outline-variant dark:border-slate-800 sticky top-0 z-40 transition-colors duration-300">
      <div class="flex items-center gap-3">
        <h1 class="font-headline text-xl font-bold text-primary dark:text-white">{pageTitle}</h1>
      </div>

      <div class="flex items-center gap-4">
        {/* Global Search */}
        <div class="hidden lg:flex items-center bg-surface-container-low dark:bg-slate-900 border border-outline-variant dark:border-slate-700 rounded-full px-4 py-1.5 focus-within:ring-2 ring-primary/20 dark:ring-sky-500/30 transition-all">
          <span class="material-symbols-outlined text-outline dark:text-slate-400 text-lg mr-2">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Global search..."
            class="bg-transparent border-none focus:ring-0 text-sm w-64 p-0 text-on-surface dark:text-white placeholder:text-outline"
          />
        </div>

        <div class="flex items-center gap-2">
          {/* Notifications Dropdown Trigger */}
          <div class="relative">
            <button
              onClick={() => setShowNotif(!showNotif)}
              class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high dark:hover:bg-slate-800 transition-colors relative text-on-surface-variant dark:text-slate-300"
            >
              <span class="material-symbols-outlined">notifications</span>
              {notifications.some(n => n.unread) && (
                <span class="absolute top-2 right-2 w-2.5 h-2.5 bg-error rounded-full"></span>
              )}
            </button>

            {showNotif && (
              <div class="absolute right-0 mt-2 w-80 bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl shadow-xl z-50 p-4 animate-scale-up">
                <div class="flex justify-between items-center pb-3 border-b border-outline-variant dark:border-slate-800">
                  <h4 class="font-headline font-semibold text-sm text-primary dark:text-white">Notifications</h4>
                  <button onClick={onMarkAllRead} class="text-xs text-primary dark:text-sky-400 hover:underline">Mark all read</button>
                </div>
                <div class="divide-y divide-outline-variant dark:divide-slate-800 max-h-64 overflow-y-auto custom-scrollbar">
                  {notifications.map(n => (
                    <div key={n.id} class={`py-3 flex items-start justify-between gap-3 ${n.unread ? 'bg-primary/5 dark:bg-sky-500/10 p-2 rounded-xl' : ''}`}>
                      <div>
                        <p class="text-xs font-bold text-primary dark:text-white">{n.title}</p>
                        <p class="text-[11px] text-on-surface-variant dark:text-slate-400 leading-tight mt-0.5">{n.desc}</p>
                        <span class="text-[10px] text-outline dark:text-slate-500 mt-1 block">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chat Quick Action */}
          <button
            onClick={() => showToast('Opening Keystone Enterprise Chat...')}
            class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high dark:hover:bg-slate-800 transition-colors text-on-surface-variant dark:text-slate-300"
            title="Open Admin Chat"
          >
            <span class="material-symbols-outlined">chat_bubble</span>
          </button>

          <div class="w-[1px] h-6 bg-outline-variant dark:bg-slate-800 mx-1"></div>

          {/* Profile Avatar */}
          <img class="w-8 h-8 rounded-full ring-2 ring-primary/10 cursor-pointer" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250" alt="User Avatar" />
        </div>
      </div>
    </header>
  );
}
