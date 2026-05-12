import { useState } from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const [searchValue, setSearchValue] = useState('');

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuBtn} type="button" aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <div className={styles.searchWrapper}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search..."
            className={styles.searchInput}
            value={searchValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchValue(e.target.value)}
          />
        </div>
      </div>
      <div className={styles.right}>
        <button className={styles.iconBtn} type="button" aria-label="Notifications">
          <Bell size={20} />
          <span className={styles.badge}>3</span>
        </button>
      </div>
    </header>
  );
}
