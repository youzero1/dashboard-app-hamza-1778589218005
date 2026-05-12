import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Users, Settings, Zap } from 'lucide-react';
import clsx from 'clsx';
import styles from './Sidebar.module.css';

type SidebarNavItem = {
  label: string;
  path: string;
  icon: React.ReactNode;
};

const navItems: SidebarNavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
  { label: 'Users', path: '/users', icon: <Users size={20} /> },
  { label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <Zap size={28} className={styles.brandIcon} />
        <span className={styles.brandText}>Dashboard</span>
      </div>
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(styles.navItem, isActive && styles.navItemActive)
            }
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className={styles.sidebarFooter}>
        <div className={styles.userInfo}>
          <div className={styles.userAvatar}>JD</div>
          <div className={styles.userDetails}>
            <span className={styles.userName}>John Doe</span>
            <span className={styles.userRole}>Administrator</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
