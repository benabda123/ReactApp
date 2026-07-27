import React, { useState } from 'react';

export default function LeaveRequestsTab({ leaveRequests, onUpdateStatus }) {
  const [filter, setFilter] = useState('all');

  const filteredRequests = filter === 'all'
    ? leaveRequests
    : leaveRequests.filter(l => l.status === filter);

  return (
    <div class="space-y-6 animate-fade-in">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 class="font-headline text-2xl font-bold text-primary dark:text-white">Leave Requests</h2>
          <p class="font-body text-sm text-on-surface-variant dark:text-slate-400">Review and approve employee time-off submissions</p>
        </div>
        <div class="flex gap-2 bg-surface-container-low dark:bg-slate-800 p-1 rounded-xl">
          {['all', 'Pending', 'Approved'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              class={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter === f
                  ? 'bg-white dark:bg-slate-900 shadow-sm text-primary dark:text-white'
                  : 'text-on-surface-variant dark:text-slate-400 hover:text-primary'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="border-b border-outline-variant dark:border-slate-800 text-xs uppercase text-on-surface-variant dark:text-slate-400">
              <tr>
                <th class="py-3 px-4">EMPLOYEE</th>
                <th class="py-3 px-4">TYPE</th>
                <th class="py-3 px-4">DATES</th>
                <th class="py-3 px-4">DURATION</th>
                <th class="py-3 px-4">REASON</th>
                <th class="py-3 px-4">STATUS</th>
                <th class="py-3 px-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-outline-variant dark:divide-slate-800 text-sm">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan="7" class="py-8 text-center text-xs text-on-surface-variant">No leave requests matching filter.</td>
                </tr>
              ) : (
                filteredRequests.map(req => (
                  <tr key={req.id} class="hover:bg-surface-container-low dark:hover:bg-slate-800/40 transition-colors">
                    <td class="py-4 px-4 font-semibold text-primary dark:text-white">
                      {req.employee}<br/>
                      <span class="text-xs font-normal text-on-surface-variant dark:text-slate-400">{req.dept}</span>
                    </td>
                    <td class="py-4 px-4 text-on-surface-variant dark:text-slate-300">{req.type}</td>
                    <td class="py-4 px-4 text-on-surface-variant dark:text-slate-300">{req.dates}</td>
                    <td class="py-4 px-4 font-mono text-xs">{req.duration}</td>
                    <td class="py-4 px-4 text-xs text-on-surface-variant dark:text-slate-400">{req.reason}</td>
                    <td class="py-4 px-4">
                      <span class={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        req.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400'
                          : req.status === 'Rejected'
                          ? 'bg-error-container text-error dark:bg-red-950/50 dark:text-red-400'
                          : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td class="py-4 px-4 text-right">
                      {req.status === 'Pending' ? (
                        <>
                          <button
                            onClick={() => onUpdateStatus(req.id, 'Approved')}
                            class="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 mr-2 transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => onUpdateStatus(req.id, 'Rejected')}
                            class="px-3 py-1 bg-error text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span class="text-xs text-outline">No action</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
