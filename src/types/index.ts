export type StatCardData = {
  id: string;
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'danger';
};

export type ActivityItem = {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  avatar: string;
};

export type ChartDataPoint = {
  label: string;
  value: number;
};

export type UserRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastActive: string;
};

export type NavItem = {
  label: string;
  path: string;
  icon: string;
};
