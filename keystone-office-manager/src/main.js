import { initialData } from './data.js';

class OfficeManagerApp {
  constructor() {
    this.state = JSON.parse(localStorage.getItem('keystone_state')) || initialData;
    this.currentTab = 'dashboard';
    this.currentLeaveFilter = 'all';

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupTheme();
    this.renderAllViews();
    this.animateCharts();
  }

  saveState() {
    localStorage.setItem('keystone_state', JSON.stringify(this.state));
  }

  setupEventListeners() {
    // Navigation Tabs (Desktop & Mobile)
    document.querySelectorAll('[data-target-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = btn.getAttribute('data-target-tab');
        this.switchTab(tab);
      });
    });

    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn?.addEventListener('click', () => this.toggleTheme());

    // Modals
    document.getElementById('add-employee-btn')?.addEventListener('click', () => {
      this.openModal('modal-employee');
    });

    document.getElementById('export-report-btn')?.addEventListener('click', () => {
      this.openModal('modal-export');
    });

    document.querySelectorAll('.close-modal').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const modal = btn.closest('.fixed');
        if (modal) modal.classList.add('hidden');
      });
    });

    // New Employee Form Submit
    const empForm = document.getElementById('form-new-employee');
    empForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleCreateEmployee();
    });

    // Download Report Trigger
    document.getElementById('trigger-download')?.addEventListener('click', () => {
      this.closeModal('modal-export');
      const format = document.querySelector('input[name="export-format"]:checked')?.value.toUpperCase() || 'PDF';
      this.showToast(`Executive Report exported successfully (${format})`);
    });

    // Leave Filter Buttons
    document.querySelectorAll('.leave-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.leave-filter-btn').forEach(b => {
          b.classList.remove('bg-white', 'dark:bg-slate-900', 'shadow-sm', 'text-primary', 'dark:text-white');
          b.classList.add('text-on-surface-variant', 'dark:text-slate-400');
        });
        btn.classList.add('bg-white', 'dark:bg-slate-900', 'shadow-sm', 'text-primary', 'dark:text-white');
        btn.classList.remove('text-on-surface-variant', 'dark:text-slate-400');

        this.currentLeaveFilter = btn.getAttribute('data-leave-filter');
        this.renderLeaveRequests();
      });
    });

    // Notifications Dropdown
    const notifBtn = document.getElementById('notif-btn');
    const notifDropdown = document.getElementById('notif-dropdown');
    notifBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      notifDropdown?.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!notifDropdown?.contains(e.target) && e.target !== notifBtn) {
        notifDropdown?.classList.add('hidden');
      }
    });

    document.getElementById('mark-all-read')?.addEventListener('click', () => {
      this.state.notifications.forEach(n => n.unread = false);
      this.saveState();
      this.renderNotifications();
      this.showToast('All notifications marked as read');
    });

    // Global Search
    const searchInput = document.getElementById('global-search');
    searchInput?.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      this.handleSearch(query);
    });

    // Save Settings
    document.getElementById('save-settings-btn')?.addEventListener('click', () => {
      this.showToast('Settings updated successfully');
    });
  }

  setupTheme() {
    const isDark = localStorage.getItem('keystone_theme') === 'dark';
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }

  toggleTheme() {
    const isDark = document.documentElement.classList.contains('dark');
    if (isDark) {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      localStorage.setItem('keystone_theme', 'light');
      this.showToast('Switched to Light Mode');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('keystone_theme', 'dark');
      this.showToast('Switched to Dark Mode');
    }
  }

  switchTab(tabId) {
    this.currentTab = tabId;

    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));

    // Show target tab
    const target = document.getElementById(`tab-${tabId}`);
    if (target) {
      target.classList.remove('hidden');
      target.classList.add('animate-fade-in');
    }

    // Update Desktop Sidebar Buttons
    document.querySelectorAll('#desktop-nav .nav-item').forEach(btn => {
      const match = btn.getAttribute('data-target-tab') === tabId;
      if (match) {
        btn.className = 'nav-item w-full flex items-center gap-3 px-4 py-3 rounded-full text-left font-body text-sm font-medium transition-all duration-200 bg-secondary-container dark:bg-sky-950/60 text-on-secondary-container dark:text-sky-300';
      } else {
        btn.className = 'nav-item w-full flex items-center gap-3 px-4 py-3 rounded-full text-left font-body text-sm font-medium transition-all duration-200 text-on-surface-variant dark:text-slate-300 hover:bg-surface-container-high dark:hover:bg-slate-800';
      }
    });

    // Update Mobile Nav Buttons
    document.querySelectorAll('#mobile-nav .mobile-nav-btn').forEach(btn => {
      const match = btn.getAttribute('data-target-tab') === tabId;
      if (match) {
        btn.classList.add('text-primary', 'dark:text-sky-400');
        btn.classList.remove('text-on-surface-variant', 'dark:text-slate-400');
      } else {
        btn.classList.remove('text-primary', 'dark:text-sky-400');
        btn.classList.add('text-on-surface-variant', 'dark:text-slate-400');
      }
    });

    // Update Title
    const titleMap = {
      dashboard: 'Admin Dashboard',
      departments: 'Departments Overview',
      leaves: 'Leave Requests Manager',
      rooms: 'Room Booking & Spaces',
      settings: 'Enterprise Settings'
    };
    const titleEl = document.getElementById('page-title');
    if (titleEl) titleEl.textContent = titleMap[tabId] || 'Admin Dashboard';

    // Animate charts if entering dashboard
    if (tabId === 'dashboard') {
      setTimeout(() => this.animateCharts(), 100);
    }
  }

  renderAllViews() {
    this.renderStats();
    this.renderActivityTable(this.state.recentActivity);
    this.renderDepartmentChart();
    this.renderDepartmentsGrid();
    this.renderLeaveRequests();
    this.renderRoomsGrid();
    this.renderNotifications();
  }

  renderStats() {
    const totalEmp = document.getElementById('stat-total-emp');
    if (totalEmp) totalEmp.textContent = this.state.stats.totalEmployees.toLocaleString();

    const pendingLeaves = document.getElementById('stat-pending-leaves');
    if (pendingLeaves) pendingLeaves.textContent = this.state.stats.pendingLeaves;

    const navBadge = document.getElementById('nav-leave-badge');
    if (navBadge) navBadge.textContent = this.state.stats.pendingLeaves;
  }

  renderActivityTable(items) {
    const tbody = document.getElementById('activity-table-body');
    if (!tbody) return;

    if (items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" class="px-6 py-8 text-center text-xs text-on-surface-variant">No activity recorded</td></tr>`;
      return;
    }

    tbody.innerHTML = items.map(act => `
      <tr class="hover:bg-surface-container-low dark:hover:bg-slate-800/40 transition-colors group">
        <td class="px-6 py-4">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full ${act.avatarBg} flex items-center justify-center font-bold text-primary text-xs">
              ${act.initials}
            </div>
            <div>
              <p class="font-body text-sm font-semibold text-on-surface dark:text-white">${act.name}</p>
              <p class="text-xs text-on-surface-variant dark:text-slate-400">${act.dept}</p>
            </div>
          </div>
        </td>
        <td class="px-6 py-4 font-body text-xs text-on-surface dark:text-slate-300 font-medium">${act.action}</td>
        <td class="px-6 py-4 font-body text-xs text-on-surface-variant dark:text-slate-400">${act.timestamp}</td>
        <td class="px-6 py-4">
          <span class="inline-flex items-center px-2.5 py-1 rounded-full font-body text-[10px] font-bold uppercase tracking-wider ${act.statusColor}">
            ${act.status}
          </span>
        </td>
      </tr>
    `).join('');
  }

  renderDepartmentChart() {
    const container = document.getElementById('dept-performance-list');
    if (!container) return;

    container.innerHTML = this.state.departments.map(dept => `
      <div>
        <div class="flex justify-between font-body text-xs text-on-surface-variant dark:text-slate-300 mb-1.5">
          <span class="font-semibold">${dept.name}</span>
          <span class="text-primary dark:text-sky-400 font-bold">${dept.performance}%</span>
        </div>
        <div class="h-2.5 w-full bg-surface-container-low dark:bg-slate-800 rounded-full overflow-hidden">
          <div class="chart-bar h-full ${dept.color} dark:bg-sky-500 rounded-full" data-target="${dept.performance}%" style="width: 0%;"></div>
        </div>
      </div>
    `).join('');
  }

  animateCharts() {
    const bars = document.querySelectorAll('.chart-bar');
    bars.forEach(bar => {
      const target = bar.getAttribute('data-target');
      if (target) {
        bar.style.width = target;
      }
    });
  }

  renderDepartmentsGrid() {
    const grid = document.getElementById('departments-grid');
    if (!grid) return;

    grid.innerHTML = this.state.departments.map(dept => `
      <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
        <div class="flex justify-between items-start mb-4">
          <div class="p-3 bg-primary-container/10 dark:bg-sky-500/10 rounded-xl">
            <span class="material-symbols-outlined text-primary dark:text-sky-400">domain</span>
          </div>
          <span class="px-2.5 py-1 bg-surface-container-high dark:bg-slate-800 text-primary dark:text-sky-400 text-xs font-bold rounded-full">${dept.count} Members</span>
        </div>
        <h3 class="font-headline text-lg font-bold text-primary dark:text-white mb-1">${dept.name}</h3>
        <p class="text-xs text-on-surface-variant dark:text-slate-400 mb-4">Lead: <span class="font-semibold text-on-surface dark:text-slate-200">${dept.lead}</span></p>

        <div class="pt-4 border-t border-outline-variant dark:border-slate-800 flex justify-between items-center text-xs">
          <span class="text-on-surface-variant dark:text-slate-400">Efficiency Score</span>
          <span class="font-bold text-emerald-600 dark:text-emerald-400">${dept.performance}%</span>
        </div>
      </div>
    `).join('');
  }

  renderLeaveRequests() {
    const tbody = document.getElementById('leaves-table-body');
    if (!tbody) return;

    let items = this.state.leaveRequests;
    if (this.currentLeaveFilter !== 'all') {
      items = items.filter(l => l.status === this.currentLeaveFilter);
    }

    if (items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="py-8 text-center text-xs text-on-surface-variant">No leave requests matching filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = items.map(req => `
      <tr class="hover:bg-surface-container-low dark:hover:bg-slate-800/40 transition-colors">
        <td class="py-4 px-4 font-semibold text-primary dark:text-white">${req.employee}<br/><span class="text-xs font-normal text-on-surface-variant dark:text-slate-400">${req.dept}</span></td>
        <td class="py-4 px-4 text-on-surface-variant dark:text-slate-300">${req.type}</td>
        <td class="py-4 px-4 text-on-surface-variant dark:text-slate-300">${req.dates}</td>
        <td class="py-4 px-4 font-mono text-xs">${req.duration}</td>
        <td class="py-4 px-4 text-xs text-on-surface-variant dark:text-slate-400">${req.reason}</td>
        <td class="py-4 px-4">
          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${req.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400' : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400'}">
            ${req.status}
          </span>
        </td>
        <td class="py-4 px-4 text-right">
          ${req.status === 'Pending' ? `
            <button data-action="approve-leave" data-id="${req.id}" class="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 mr-2 transition-colors">Approve</button>
            <button data-action="reject-leave" data-id="${req.id}" class="px-3 py-1 bg-error text-white rounded-lg text-xs font-semibold hover:bg-red-700 transition-colors">Reject</button>
          ` : `<span class="text-xs text-outline">No action</span>`}
        </td>
      </tr>
    `).join('');

    // Attach approve/reject events
    tbody.querySelectorAll('[data-action="approve-leave"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        this.updateLeaveStatus(id, 'Approved');
      });
    });

    tbody.querySelectorAll('[data-action="reject-leave"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        this.updateLeaveStatus(id, 'Rejected');
      });
    });
  }

  updateLeaveStatus(id, status) {
    const item = this.state.leaveRequests.find(l => l.id === id);
    if (item) {
      item.status = status;
      if (status === 'Approved' || status === 'Rejected') {
        this.state.stats.pendingLeaves = Math.max(0, this.state.stats.pendingLeaves - 1);
      }
      this.saveState();
      this.renderStats();
      this.renderLeaveRequests();
      this.showToast(`Leave request for ${item.employee} ${status.toLowerCase()}`);
    }
  }

  renderRoomsGrid() {
    const grid = document.getElementById('rooms-grid');
    if (!grid) return;

    grid.innerHTML = this.state.roomBookings.map(room => `
      <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-start mb-3">
            <span class="px-2.5 py-1 bg-surface-container-high dark:bg-slate-800 text-primary dark:text-sky-400 text-xs font-semibold rounded-full">${room.floor}</span>
            <span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 text-[10px] font-bold uppercase rounded-full">${room.status}</span>
          </div>
          <h3 class="font-headline text-lg font-bold text-primary dark:text-white">${room.room}</h3>
          <p class="text-xs text-on-surface-variant dark:text-slate-400 mb-4">Reserved by: <span class="font-semibold text-on-surface dark:text-slate-200">${room.host}</span> (${room.attendees} attendees)</p>
        </div>

        <div class="pt-4 border-t border-outline-variant dark:border-slate-800 flex justify-between items-center">
          <div class="flex items-center gap-2 text-xs font-mono text-primary dark:text-sky-400 font-semibold">
            <span class="material-symbols-outlined text-base">schedule</span>
            <span>${room.time}</span>
          </div>
          <button data-room-id="${room.id}" class="book-again-btn px-4 py-1.5 border border-outline-variant dark:border-slate-700 rounded-xl text-xs font-semibold hover:bg-surface-container-low dark:hover:bg-slate-800 transition-colors">
            Reserve Space
          </button>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.book-again-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.showToast('Room reservation created successfully');
      });
    });
  }

  renderNotifications() {
    const list = document.getElementById('notif-list');
    if (!list) return;

    list.innerHTML = this.state.notifications.map(n => `
      <div class="py-3 flex items-start justify-between gap-3 ${n.unread ? 'bg-primary/5 dark:bg-sky-500/10 p-2 rounded-xl' : ''}">
        <div>
          <p class="text-xs font-bold text-primary dark:text-white">${n.title}</p>
          <p class="text-[11px] text-on-surface-variant dark:text-slate-400 leading-tight mt-0.5">${n.desc}</p>
          <span class="text-[10px] text-outline dark:text-slate-500 mt-1 block">${n.time}</span>
        </div>
      </div>
    `).join('');
  }

  handleCreateEmployee() {
    const name = document.getElementById('emp-name')?.value;
    const email = document.getElementById('emp-email')?.value;
    const dept = document.getElementById('emp-dept')?.value;
    const role = document.getElementById('emp-role')?.value;
    const location = document.getElementById('emp-location')?.value || 'New York HQ';

    if (!name || !email) return;

    // Add to stats & list
    this.state.stats.totalEmployees += 1;

    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    const newActivity = {
      id: Date.now(),
      initials,
      avatarBg: 'bg-primary-fixed',
      name,
      dept,
      action: `Onboarded as ${role}`,
      timestamp: 'Just now',
      status: 'Success',
      statusColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
    };

    this.state.recentActivity.unshift(newActivity);
    this.saveState();

    this.renderStats();
    this.renderActivityTable(this.state.recentActivity);
    this.closeModal('modal-employee');

    // Reset form
    document.getElementById('form-new-employee')?.reset();

    this.showToast(`New Employee ${name} created successfully!`);
  }

  handleSearch(query) {
    if (!query) {
      this.renderActivityTable(this.state.recentActivity);
      return;
    }

    const filtered = this.state.recentActivity.filter(item =>
      item.name.toLowerCase().includes(query) ||
      item.dept.toLowerCase().includes(query) ||
      item.action.toLowerCase().includes(query)
    );

    this.renderActivityTable(filtered);
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('hidden');
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('hidden');
  }

  showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.remove('translate-y-[-100%]', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-[-100%]', 'opacity-0');
    }, 3000);
  }
}

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new OfficeManagerApp();
});
