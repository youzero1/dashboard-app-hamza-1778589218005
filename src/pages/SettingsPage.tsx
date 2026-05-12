import { useState } from 'react';
import { Save } from 'lucide-react';
import styles from './SettingsPage.module.css';

export default function SettingsPage() {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@example.com');
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Settings</h1>
        <p className={styles.pageSubtitle}>Manage your account preferences.</p>
      </div>
      <div className={styles.card}>
        <form onSubmit={handleSave} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="settings-name">Full Name</label>
            <input
              id="settings-name"
              type="text"
              className={styles.input}
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="settings-email">Email Address</label>
            <input
              id="settings-email"
              type="email"
              className={styles.input}
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            />
          </div>
          <div className={styles.checkboxField}>
            <input
              id="settings-notifications"
              type="checkbox"
              className={styles.checkbox}
              checked={notifications}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNotifications(e.target.checked)}
            />
            <label className={styles.checkboxLabel} htmlFor="settings-notifications">
              Enable email notifications
            </label>
          </div>
          <div className={styles.actions}>
            <button type="submit" className={styles.saveBtn}>
              <Save size={16} />
              Save Changes
            </button>
            {saved && <span className={styles.savedMessage}>Settings saved!</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
