import UsersTable from '@/components/users/UsersTable';
import { usersData } from '@/lib/data';
import styles from './UsersPage.module.css';

export default function UsersPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Users</h1>
        <p className={styles.pageSubtitle}>Manage your team members and their roles.</p>
      </div>
      <UsersTable data={usersData} />
    </div>
  );
}
