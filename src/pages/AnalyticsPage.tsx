import RevenueChart from '@/components/dashboard/RevenueChart';
import TrafficChart from '@/components/dashboard/TrafficChart';
import { revenueData, trafficData } from '@/lib/data';
import styles from './AnalyticsPage.module.css';

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Analytics</h1>
        <p className={styles.pageSubtitle}>Detailed metrics and performance data.</p>
      </div>
      <div className={styles.grid}>
        <RevenueChart data={revenueData} />
        <TrafficChart data={trafficData} />
      </div>
    </div>
  );
}
