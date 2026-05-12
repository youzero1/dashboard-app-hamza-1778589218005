import styles from './ActivityFeed.module.css';
import type { ActivityItem } from '@/types';

type ActivityFeedProps = {
  data: ActivityItem[];
};

export default function ActivityFeed({ data }: ActivityFeedProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Recent Activity</h3>
        <span className={styles.subtitle}>Latest team actions</span>
      </div>
      <div className={styles.list}>
        {data.map((item) => (
          <div key={item.id} className={styles.item}>
            <div className={styles.avatar}>{item.avatar}</div>
            <div className={styles.itemContent}>
              <p className={styles.itemText}>
                <strong>{item.user}</strong> {item.action}{' '}
                <span className={styles.target}>{item.target}</span>
              </p>
              <span className={styles.time}>{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
