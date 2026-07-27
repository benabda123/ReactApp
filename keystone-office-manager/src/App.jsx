import React, { useState, useEffect, useMemo } from 'react';
import { initialData } from './data/initialData.js';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MobileNav from './components/MobileNav';
import DashboardTab from './components/DashboardTab';
import DepartmentsTab from './components/DepartmentsTab';
import LeaveRequestsTab from './components/LeaveRequestsTab';
import RoomBookingTab from './components/RoomBookingTab';
import SettingsTab from './components/SettingsTab';
import NewEmployeeModal from './components/NewEmployeeModal';
import ExportReportModal from './components/ExportReportModal';
import Toast from './components/Toast';

export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('keystone_react_state');
    return saved ? JSON.parse(saved) : initialData;
  });

  const [currentTab, setCurrentTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('keystone_theme') === 'dark';
  });

  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });

  // Theme Sync
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      localStorage.setItem('keystone_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      localStorage.setItem('keystone_theme', 'light');
    }
  }, [isDarkMode]);

  // Persist State
  useEffect(() => {
    localStorage.setItem('keystone_react_state', JSON.stringify(data));
  }, [data]);

  const showToastMsg = (msg) => {
    setToast({ visible: true, message: msg });
    setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 3000);
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
    showToastMsg(!isDarkMode ? 'Switched to Dark Mode' : 'Switched to Light Mode');
  };

  const handleAddEmployee = (emp) => {
    const initials = emp.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    const newAct = {
      id: Date.now(),
      initials,
      avatarBg: 'bg-primary-fixed',
      name: emp.name,
      dept: emp.dept,
      action: `Onboarded as ${emp.role}`,
      timestamp: 'Just now',
      status: 'Success',
      statusColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
    };

    setData(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        totalEmployees: prev.stats.totalEmployees + 1
      },
      recentActivity: [newAct, ...prev.recentActivity]
    }));

    showToastMsg(`New Employee ${emp.name} added successfully!`);
  };

  const handleUpdateLeaveStatus = (id, newStatus) => {
    setData(prev => {
      const updatedList = prev.leaveRequests.map(item =>
        item.id === id ? { ...item, status: newStatus } : item
      );

      const target = prev.leaveRequests.find(item => item.id === id);
      const decPending = target && target.status === 'Pending' && (newStatus === 'Approved' || newStatus === 'Rejected');

      return {
        ...prev,
        stats: {
          ...prev.stats,
          pendingLeaves: decPending ? Math.max(0, prev.stats.pendingLeaves - 1) : prev.stats.pendingLeaves
        },
        leaveRequests: updatedList
      };
    });

    showToastMsg(`Leave request ${newStatus.toLowerCase()}`);
  };

  const handleMarkAllRead = () => {
    setData(prev => ({
      ...prev,
      notifications: prev.notifications.map(n => ({ ...n, unread: false }))
    }));
    showToastMsg('All notifications marked as read');
  };

  const titleMap = {
    dashboard: 'Admin Dashboard',
    departments: 'Departments Overview',
    leaves: 'Leave Requests Manager',
    rooms: 'Room Booking & Spaces',
    settings: 'Enterprise Settings'
  };

  return (
    <div class="flex h-screen overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        pendingLeavesCount={data.stats.pendingLeaves}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Workspace */}
      <main class="flex-1 flex flex-col min-w-0 overflow-y-auto custom-scrollbar pb-20 md:pb-6">
        {/* Top Header */}
        <Header
          pageTitle={titleMap[currentTab] || 'Admin Dashboard'}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          notifications={data.notifications}
          onMarkAllRead={handleMarkAllRead}
          showToast={showToastMsg}
        />

        {/* Dynamic Tab Views */}
        <div class="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto w-full flex-1">
          {currentTab === 'dashboard' && (
            <DashboardTab
              stats={data.stats}
              activity={data.recentActivity}
              departments={data.departments}
              searchQuery={searchQuery}
              onOpenEmployeeModal={() => setShowEmployeeModal(true)}
              onOpenExportModal={() => setShowExportModal(true)}
              onOpenScheduleModal={() => showToastMsg('Server maintenance schedule: 02:00 AM - 03:30 AM EST')}
            />
          )}

          {currentTab === 'departments' && (
            <DepartmentsTab
              departments={data.departments}
              showToast={showToastMsg}
            />
          )}

          {currentTab === 'leaves' && (
            <LeaveRequestsTab
              leaveRequests={data.leaveRequests}
              onUpdateStatus={handleUpdateLeaveStatus}
            />
          )}

          {currentTab === 'rooms' && (
            <RoomBookingTab
              roomBookings={data.roomBookings}
              showToast={showToastMsg}
            />
          )}

          {currentTab === 'settings' && (
            <SettingsTab
              showToast={showToastMsg}
            />
          )}
        </div>

        {/* Footer */}
        <footer class="mt-auto px-6 py-6 border-t border-outline-variant dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-on-surface-variant dark:text-slate-400">
          <p>© 2026 Keystone Enterprise Solutions. All rights reserved.</p>
          <div class="flex gap-6">
            <a href="#" class="hover:text-primary dark:hover:text-sky-400 transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-primary dark:hover:text-sky-400 transition-colors">Support Desk</a>
            <a href="#" class="hover:text-primary dark:hover:text-sky-400 transition-colors">API Documentation</a>
          </div>
        </footer>
      </main>

      {/* Mobile Navigation */}
      <MobileNav currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Modals */}
      <NewEmployeeModal
        isOpen={showEmployeeModal}
        onClose={() => setShowEmployeeModal(false)}
        onAddEmployee={handleAddEmployee}
      />

      <ExportReportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={(format) => showToastMsg(`Executive Report exported (${format})`)}
      />

      {/* Toast Alert */}
      <Toast toast={toast} />
    </div>
  );
}
