export const initialData = {
  stats: {
    totalEmployees: 1284,
    employeeGrowth: '+4%',
    activeTasks: 84,
    taskStatus: 'On Track',
    pendingLeaves: 12,
    leaveUrgency: 'High',
    systemHealth: '99.8%',
    healthStatus: 'Stable'
  },
  departments: [
    { id: 'prod', name: 'Product & Design', count: 320, performance: 94, lead: 'Jane Smith', color: 'bg-primary' },
    { id: 'eng', name: 'Engineering', count: 540, performance: 88, lead: 'Alex Chen', color: 'bg-primary/80' },
    { id: 'ops', name: 'Operations', count: 210, performance: 72, lead: 'Sarah Jenkins', color: 'bg-primary/60' },
    { id: 'mktg', name: 'Marketing', count: 144, performance: 91, lead: 'David Ross', color: 'bg-primary/70' },
    { id: 'hr', name: 'Human Resources', count: 70, performance: 85, lead: 'Alice Lowe', color: 'bg-primary/75' }
  ],
  recentActivity: [
    { id: 1, initials: 'JS', avatarBg: 'bg-primary-fixed', name: 'Jane Smith', dept: 'Product Dept', action: 'Updated Q4 Roadmap', timestamp: '10:45 AM', status: 'Review', statusColor: 'bg-surface-container-highest text-primary' },
    { id: 2, initials: 'RK', avatarBg: 'bg-secondary-fixed', name: 'Robert King', dept: 'Finance Dept', action: 'Submitted Expense Report', timestamp: '09:12 AM', status: 'Approved', statusColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' },
    { id: 3, initials: 'AL', avatarBg: 'bg-tertiary-fixed', name: 'Alice Lowe', dept: 'HR Dept', action: 'Modified Policy Handbook', timestamp: 'Yesterday', status: 'Review', statusColor: 'bg-surface-container-highest text-primary' },
    { id: 4, initials: 'MW', avatarBg: 'bg-primary-fixed', name: 'Marcus White', dept: 'IT Support', action: 'System Maintenance Completed', timestamp: 'Yesterday', status: 'Success', statusColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' },
    { id: 5, initials: 'AC', avatarBg: 'bg-secondary-fixed', name: 'Alex Chen', dept: 'Engineering', action: 'Deployed v2.4.0 Production Patch', timestamp: '2 days ago', status: 'Success', statusColor: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' }
  ],
  employeesList: [
    { id: 'EMP-001', name: 'Jane Smith', email: 'j.smith@keystone.io', role: 'VP of Product', dept: 'Product & Design', status: 'Active', location: 'New York HQ' },
    { id: 'EMP-002', name: 'Robert King', email: 'r.king@keystone.io', role: 'Senior Financial Analyst', dept: 'Finance', status: 'Active', location: 'London Office' },
    { id: 'EMP-003', name: 'Alice Lowe', email: 'a.lowe@keystone.io', role: 'HR Lead Specialist', dept: 'Human Resources', status: 'Active', location: 'New York HQ' },
    { id: 'EMP-004', name: 'Marcus White', email: 'm.white@keystone.io', role: 'DevOps Lead Engineer', dept: 'Engineering', status: 'Active', location: 'Remote / US' },
    { id: 'EMP-005', name: 'Alex Chen', email: 'a.chen@keystone.io', role: 'Engineering Director', dept: 'Engineering', status: 'Active', location: 'San Francisco' },
    { id: 'EMP-006', name: 'Sarah Jenkins', email: 's.jenkins@keystone.io', role: 'Head of Operations', dept: 'Operations', status: 'Active', location: 'New York HQ' },
    { id: 'EMP-007', name: 'David Ross', email: 'd.ross@keystone.io', role: 'Marketing Strategist', dept: 'Marketing', status: 'On Leave', location: 'Chicago' }
  ],
  leaveRequests: [
    { id: 'LR-101', employee: 'David Ross', dept: 'Marketing', type: 'Annual Leave', dates: 'Aug 01 - Aug 10', duration: '8 days', status: 'Pending', reason: 'Family vacation' },
    { id: 'LR-102', employee: 'Elena Rostova', dept: 'Engineering', type: 'Sick Leave', dates: 'Jul 28 - Jul 29', duration: '2 days', status: 'Approved', reason: 'Medical appointment' },
    { id: 'LR-103', employee: 'Liam O\'Connor', dept: 'Operations', type: 'Personal Leave', dates: 'Aug 05 - Aug 06', duration: '2 days', status: 'Pending', reason: 'Family event' },
    { id: 'LR-104', employee: 'Sofia Martinez', dept: 'Product & Design', type: 'Maternity Leave', dates: 'Sep 01 - Nov 30', duration: '90 days', status: 'Approved', reason: 'Parental leave' }
  ],
  roomBookings: [
    { id: 'RB-201', room: 'Conference Room Alpha', floor: 'Floor 4', time: '14:00 - 15:30', host: 'Jane Smith', attendees: 8, status: 'Confirmed' },
    { id: 'RB-202', room: 'Executive Boardroom', floor: 'Floor 12', time: '16:00 - 17:30', host: 'Executive Committee', attendees: 14, status: 'In Progress' },
    { id: 'RB-203', room: 'Creative Lab B', floor: 'Floor 2', time: '10:00 - 11:30', host: 'David Ross', attendees: 5, status: 'Confirmed' },
    { id: 'RB-204', room: 'Focus Pod 3', floor: 'Floor 3', time: '11:00 - 12:00', host: 'Marcus White', attendees: 1, status: 'Confirmed' }
  ],
  notifications: [
    { id: 1, title: 'Server Maintenance', desc: 'Scheduled migration tonight at 02:00 AM EST.', time: '10m ago', unread: true },
    { id: 2, title: 'New Leave Request', desc: 'David Ross requested 8 days of Annual Leave.', time: '1h ago', unread: true },
    { id: 3, title: 'Q4 Budget Approved', desc: 'Finance department completed report sign-off.', time: '3h ago', unread: false }
  ]
};
