import React from 'react';

export default function Toast({ toast }) {
  if (!toast.visible) return null;

  return (
    <div class="fixed top-20 right-6 z-50 animate-fade-in pointer-events-none">
      <div class="bg-primary text-white dark:bg-sky-600 px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3">
        <span class="material-symbols-outlined text-emerald-400">check_circle</span>
        <span class="text-xs font-semibold">{toast.message}</span>
      </div>
    </div>
  );
}
