import React, { useState } from 'react';

export default function NewEmployeeModal({ isOpen, onClose, onAddEmployee }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dept, setDept] = useState('Product & Design');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('New York HQ');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    onAddEmployee({ name, email, dept, role: role || 'Team Member', location });

    // Reset form
    setName('');
    setEmail('');
    setRole('');
    onClose();
  };

  return (
    <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-3xl p-6 w-full max-w-lg shadow-2xl animate-scale-up">
        <div class="flex justify-between items-center pb-4 border-b border-outline-variant dark:border-slate-800">
          <h3 class="font-headline font-bold text-lg text-primary dark:text-white">Add New Employee</h3>
          <button onClick={onClose} class="text-on-surface-variant hover:text-primary"><span class="material-symbols-outlined">close</span></button>
        </div>
        <form onSubmit={handleSubmit} class="space-y-4 py-4">
          <div>
            <label class="block text-xs font-semibold text-on-surface-variant dark:text-slate-400 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sarah Jenkins"
              class="w-full text-sm bg-surface-container-low dark:bg-slate-800 border-outline-variant dark:border-slate-700 rounded-xl p-2.5 dark:text-white"
            />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-on-surface-variant dark:text-slate-400 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="s.jenkins@keystone.io"
                class="w-full text-sm bg-surface-container-low dark:bg-slate-800 border-outline-variant dark:border-slate-700 rounded-xl p-2.5 dark:text-white"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold text-on-surface-variant dark:text-slate-400 mb-1">Department</label>
              <select
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                class="w-full text-sm bg-surface-container-low dark:bg-slate-800 border-outline-variant dark:border-slate-700 rounded-xl p-2.5 dark:text-white"
              >
                <option value="Product & Design">Product & Design</option>
                <option value="Engineering">Engineering</option>
                <option value="Operations">Operations</option>
                <option value="Marketing">Marketing</option>
                <option value="Human Resources">Human Resources</option>
              </select>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-on-surface-variant dark:text-slate-400 mb-1">Role Title</label>
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Senior Engineer"
                class="w-full text-sm bg-surface-container-low dark:bg-slate-800 border-outline-variant dark:border-slate-700 rounded-xl p-2.5 dark:text-white"
              />
            </div>
            <div>
              <label class="block text-xs font-semibold text-on-surface-variant dark:text-slate-400 mb-1">Office Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="New York HQ"
                class="w-full text-sm bg-surface-container-low dark:bg-slate-800 border-outline-variant dark:border-slate-700 rounded-xl p-2.5 dark:text-white"
              />
            </div>
          </div>
          <div class="pt-4 border-t border-outline-variant dark:border-slate-800 flex justify-end gap-3">
            <button type="button" onClick={onClose} class="px-4 py-2 border border-outline-variant dark:border-slate-700 rounded-xl text-xs font-semibold text-on-surface-variant">Cancel</button>
            <button type="submit" class="px-5 py-2 bg-primary dark:bg-sky-600 text-white rounded-xl text-xs font-semibold">Save Employee</button>
          </div>
        </form>
      </div>
    </div>
  );
}
