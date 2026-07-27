import React from 'react';

export default function DepartmentsTab({ departments, showToast }) {
  return (
    <div class="space-y-6 animate-fade-in">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="font-headline text-2xl font-bold text-primary dark:text-white">Department Overview</h2>
          <p class="font-body text-sm text-on-surface-variant dark:text-slate-400">Manage structure, headcounts, and leadership</p>
        </div>
        <button
          onClick={() => showToast('New Department modal opened')}
          class="px-4 py-2 bg-primary dark:bg-sky-600 text-white rounded-xl text-xs font-semibold flex items-center gap-2"
        >
          <span class="material-symbols-outlined text-sm">add</span> New Department
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map(dept => (
          <div key={dept.id} class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
            <div class="flex justify-between items-start mb-4">
              <div class="p-3 bg-primary-container/10 dark:bg-sky-500/10 rounded-xl">
                <span class="material-symbols-outlined text-primary dark:text-sky-400">domain</span>
              </div>
              <span class="px-2.5 py-1 bg-surface-container-high dark:bg-slate-800 text-primary dark:text-sky-400 text-xs font-bold rounded-full">{dept.count} Members</span>
            </div>
            <h3 class="font-headline text-lg font-bold text-primary dark:text-white mb-1">{dept.name}</h3>
            <p class="text-xs text-on-surface-variant dark:text-slate-400 mb-4">Lead: <span class="font-semibold text-on-surface dark:text-slate-200">{dept.lead}</span></p>

            <div class="pt-4 border-t border-outline-variant dark:border-slate-800 flex justify-between items-center text-xs">
              <span class="text-on-surface-variant dark:text-slate-400">Efficiency Score</span>
              <span class="font-bold text-emerald-600 dark:text-emerald-400">{dept.performance}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
