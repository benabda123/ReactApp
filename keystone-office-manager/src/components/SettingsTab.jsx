import React, { useState } from 'react';

export default function SettingsTab({ showToast }) {
  const [orgName, setOrgName] = useState('Keystone Enterprise Solutions');
  const [adminEmail, setAdminEmail] = useState('admin@keystone.io');
  const [twoFactor, setTwoFactor] = useState(true);

  const handleSave = () => {
    showToast('Enterprise Settings updated successfully');
  };

  return (
    <div class="space-y-6 animate-fade-in">
      <div>
        <h2 class="font-headline text-2xl font-bold text-primary dark:text-white">Enterprise Settings</h2>
        <p class="font-body text-sm text-on-surface-variant dark:text-slate-400">System configurations, security, and administrative preferences</p>
      </div>

      <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 max-w-4xl">
        <div>
          <h3 class="font-headline font-bold text-base text-primary dark:text-white mb-4">Organization Profile</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-on-surface-variant dark:text-slate-400 mb-1">Organization Name</label>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                class="w-full text-sm bg-surface-container-low dark:bg-slate-800 border-outline-variant dark:border-slate-700 rounded-xl p-2.5 dark:text-white"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold text-on-surface-variant dark:text-slate-400 mb-1">Admin Email</label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                class="w-full text-sm bg-surface-container-low dark:bg-slate-800 border-outline-variant dark:border-slate-700 rounded-xl p-2.5 dark:text-white"
              />
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-outline-variant dark:border-slate-800">
          <h3 class="font-headline font-bold text-base text-primary dark:text-white mb-4">Security & Access Control</h3>
          <div class="flex items-center justify-between py-2">
            <div>
              <p class="text-sm font-semibold text-on-surface dark:text-white">Two-Factor Authentication (2FA)</p>
              <p class="text-xs text-on-surface-variant dark:text-slate-400">Require 2FA for all administrator accounts</p>
            </div>
            <input
              type="checkbox"
              checked={twoFactor}
              onChange={(e) => setTwoFactor(e.target.checked)}
              class="rounded border-outline-variant text-primary focus:ring-primary h-5 w-5 cursor-pointer"
            />
          </div>
        </div>

        <div class="pt-4 border-t border-outline-variant dark:border-slate-800 flex justify-end gap-3">
          <button
            onClick={handleSave}
            class="px-5 py-2.5 bg-primary dark:bg-sky-600 text-white rounded-xl text-xs font-semibold hover:opacity-95 transition-opacity"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
