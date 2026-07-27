import React, { useEffect, useState } from 'react';

export default function DashboardTab({ stats, activity, departments, onOpenEmployeeModal, onOpenExportModal, onOpenScheduleModal, searchQuery }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const filteredActivity = searchQuery
    ? activity.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.dept.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.action.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : activity;

  return (
    <div class="space-y-6 animate-fade-in">
      {/* Welcome Header Banner */}
      <section class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h2 class="font-headline text-2xl lg:text-3xl font-bold text-primary dark:text-white">Welcome back, Admin</h2>
          <p class="font-body text-sm text-on-surface-variant dark:text-slate-400">Here's what's happening at Keystone HQ today.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <button
            onClick={onOpenExportModal}
            class="px-5 py-2.5 bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-700 rounded-xl font-body text-xs font-semibold text-primary dark:text-sky-400 hover:bg-surface-container-low dark:hover:bg-slate-800 transition-all flex items-center gap-2 shadow-sm"
          >
            <span class="material-symbols-outlined text-base">download</span> Export Report
          </button>
          <button
            onClick={onOpenEmployeeModal}
            class="px-5 py-2.5 bg-primary dark:bg-sky-600 text-on-primary rounded-xl font-body text-xs font-semibold hover:opacity-95 shadow-md shadow-primary/20 transition-all flex items-center gap-2"
          >
            <span class="material-symbols-outlined text-base">add</span> New Employee
          </button>
        </div>
      </section>

      {/* Summary Cards Bento Grid */}
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Employees */}
        <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-primary-container/10 dark:bg-sky-500/10 rounded-xl">
              <span class="material-symbols-outlined text-primary dark:text-sky-400">group</span>
            </div>
            <span class="font-body text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full">{stats.employeeGrowth}</span>
          </div>
          <p class="font-body text-xs font-semibold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">Total Employees</p>
          <p class="font-headline text-3xl font-bold text-primary dark:text-white mt-1">{stats.totalEmployees.toLocaleString()}</p>
        </div>

        <!-- Active Tasks -->
        <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-surface-container-highest dark:bg-slate-800 rounded-xl">
              <span class="material-symbols-outlined text-primary dark:text-sky-400">assignment</span>
            </div>
            <span class="font-body text-xs font-medium text-on-surface-variant dark:text-slate-400">{stats.taskStatus}</span>
          </div>
          <p class="font-body text-xs font-semibold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">Active Tasks</p>
          <p class="font-headline text-3xl font-bold text-primary dark:text-white mt-1">{stats.activeTasks}</p>
        </div>

        <!-- Pending Leaves -->
        <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-error-container/20 rounded-xl">
              <span class="material-symbols-outlined text-error">event_busy</span>
            </div>
            <span class="font-body text-xs font-bold text-error bg-error-container/60 dark:bg-red-950/60 dark:text-red-400 px-2.5 py-1 rounded-full">{stats.leaveUrgency}</span>
          </div>
          <p class="font-body text-xs font-semibold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">Pending Leaves</p>
          <p class="font-headline text-3xl font-bold text-primary dark:text-white mt-1">{stats.pendingLeaves}</p>
        </div>

        <!-- System Health -->
        <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
          <div class="flex justify-between items-start mb-4">
            <div class="p-2 bg-surface-container-highest dark:bg-slate-800 rounded-xl">
              <span class="material-symbols-outlined text-primary dark:text-sky-400">health_and_safety</span>
            </div>
            <span class="font-body text-xs font-bold text-emerald-600 dark:text-emerald-400">{stats.healthStatus}</span>
          </div>
          <p class="font-body text-xs font-semibold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">System Health</p>
          <p class="font-headline text-3xl font-bold text-primary dark:text-white mt-1">{stats.systemHealth}</p>
        </div>
      </section>

      <!-- Main Grid Section -->
      <section class="grid grid-cols-12 gap-6">
        <!-- Recent Activity Table -->
        <div class="col-span-12 xl:col-span-8 bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div class="px-6 py-4 border-b border-outline-variant dark:border-slate-800 flex justify-between items-center bg-surface-container-lowest dark:bg-slate-900">
            <div>
              <h3 class="font-headline text-lg font-bold text-primary dark:text-white">Recent Activity</h3>
              <p class="text-xs text-on-surface-variant dark:text-slate-400">Live operational logs across all departments</p>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead class="bg-surface-container-low dark:bg-slate-800/50 border-b border-outline-variant dark:border-slate-800">
                <tr>
                  <th class="px-6 py-3 font-body text-xs font-semibold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">EMPLOYEE</th>
                  <th class="px-6 py-3 font-body text-xs font-semibold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">ACTION</th>
                  <th class="px-6 py-3 font-body text-xs font-semibold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">TIMESTAMP</th>
                  <th class="px-6 py-3 font-body text-xs font-semibold text-on-surface-variant dark:text-slate-400 uppercase tracking-wider">STATUS</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-outline-variant dark:divide-slate-800">
                {filteredActivity.length === 0 ? (
                  <tr>
                    <td colSpan="4" class="px-6 py-8 text-center text-xs text-on-surface-variant">No activity matching search criteria</td>
                  </tr>
                ) : (
                  filteredActivity.map(act => (
                    <tr key={act.id} class="hover:bg-surface-container-low dark:hover:bg-slate-800/40 transition-colors group">
                      <td class="px-6 py-4">
                        <div class="flex items-center gap-3">
                          <div class={`w-8 h-8 rounded-full ${act.avatarBg} flex items-center justify-center font-bold text-primary text-xs`}>
                            {act.initials}
                          </div>
                          <div>
                            <p class="font-body text-sm font-semibold text-on-surface dark:text-white">{act.name}</p>
                            <p class="text-xs text-on-surface-variant dark:text-slate-400">{act.dept}</p>
                          </div>
                        </div>
                      </td>
                      <td class="px-6 py-4 font-body text-xs text-on-surface dark:text-slate-300 font-medium">{act.action}</td>
                      <td class="px-6 py-4 font-body text-xs text-on-surface-variant dark:text-slate-400">{act.timestamp}</td>
                      <td class="px-6 py-4">
                        <span class={`inline-flex items-center px-2.5 py-1 rounded-full font-body text-[10px] font-bold uppercase tracking-wider ${act.statusColor}`}>
                          {act.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Side Widgets -->
        <div class="col-span-12 xl:col-span-4 flex flex-col gap-6">
          <!-- Department Performance Chart -->
          <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 shadow-sm flex-1">
            <h3 class="font-headline text-lg font-bold text-primary dark:text-white mb-6">Department Performance</h3>
            <div class="space-y-5">
              {departments.map(dept => (
                <div key={dept.id}>
                  <div class="flex justify-between font-body text-xs text-on-surface-variant dark:text-slate-300 mb-1.5">
                    <span class="font-semibold">{dept.name}</span>
                    <span class="text-primary dark:text-sky-400 font-bold">{dept.performance}%</span>
                  </div>
                  <div class="h-2.5 w-full bg-surface-container-low dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      class={`h-full ${dept.color} dark:bg-sky-500 rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: animated ? `${dept.performance}%` : '0%' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div class="mt-6 pt-4 border-t border-outline-variant dark:border-slate-800">
              <div class="flex items-center gap-3 text-on-surface-variant dark:text-slate-400">
                <span class="material-symbols-outlined text-primary dark:text-sky-400 text-lg">insights</span>
                <p class="font-body text-xs italic">Overall output is 12% higher than last quarter.</p>
              </div>
            </div>
          </div>

          <!-- System Advisory Widget -->
          <div class="bg-primary-container dark:bg-slate-800 text-on-primary-container rounded-2xl p-6 shadow-sm relative overflow-hidden">
            <div class="flex items-center gap-3 mb-3">
              <span class="material-symbols-outlined text-sky-300">info</span>
              <h4 class="font-headline text-base font-bold text-white">System Advisory</h4>
            </div>
            <p class="font-body text-xs mb-5 text-sky-100/90 leading-relaxed">Scheduled server migration will occur at 02:00 AM EST tonight. Some services may experience temporary latency.</p>
            <button
              onClick={onOpenScheduleModal}
              class="w-full py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-body text-xs font-semibold transition-colors"
            >
              View Full Schedule
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
