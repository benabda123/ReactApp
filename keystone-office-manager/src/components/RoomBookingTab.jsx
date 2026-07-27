import React from 'react';

export default function RoomBookingTab({ roomBookings, showToast }) {
  return (
    <div class="space-y-6 animate-fade-in">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="font-headline text-2xl font-bold text-primary dark:text-white">Room Booking & Spaces</h2>
          <p class="font-body text-sm text-on-surface-variant dark:text-slate-400">Schedule conference rooms and shared workstations</p>
        </div>
        <button
          onClick={() => showToast('Space reservation created successfully')}
          class="px-4 py-2 bg-primary dark:bg-sky-600 text-white rounded-xl text-xs font-semibold flex items-center gap-2"
        >
          <span class="material-symbols-outlined text-sm">add</span> Book Space
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {roomBookings.map(room => (
          <div key={room.id} class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-start mb-3">
                <span class="px-2.5 py-1 bg-surface-container-high dark:bg-slate-800 text-primary dark:text-sky-400 text-xs font-semibold rounded-full">{room.floor}</span>
                <span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 text-[10px] font-bold uppercase rounded-full">{room.status}</span>
              </div>
              <h3 class="font-headline text-lg font-bold text-primary dark:text-white">{room.room}</h3>
              <p class="text-xs text-on-surface-variant dark:text-slate-400 mb-4">
                Reserved by: <span class="font-semibold text-on-surface dark:text-slate-200">{room.host}</span> ({room.attendees} attendees)
              </p>
            </div>

            <div class="pt-4 border-t border-outline-variant dark:border-slate-800 flex justify-between items-center">
              <div class="flex items-center gap-2 text-xs font-mono text-primary dark:text-sky-400 font-semibold">
                <span class="material-symbols-outlined text-base">schedule</span>
                <span>{room.time}</span>
              </div>
              <button
                onClick={() => showToast(`Room ${room.room} reserved successfully`)}
                class="px-4 py-1.5 border border-outline-variant dark:border-slate-700 rounded-xl text-xs font-semibold hover:bg-surface-container-low dark:hover:bg-slate-800 transition-colors"
              >
                Reserve Space
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
