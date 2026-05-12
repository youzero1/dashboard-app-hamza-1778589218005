import StatCard from '@/components/dashboard/StatCard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import TrafficChart from '@/components/dashboard/TrafficChart';
import ActivityFeed from '@/components/dashboard/ActivityFeed';
import { statsData, revenueData, trafficData, activityData } from '@/lib/data';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Dashboard</h1>
        <p className={styles.pageSubtitle}>Welcome back! Here is an overview of your project.</p>
      </div>
      <div className={styles.statsGrid}>
        {statsData.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>
      <div className={styles.chartsRow}>
        <div className={styles.chartMain}>
          <RevenueChart data={revenueData} />
        </div>
        <div className={styles.chartSide}>
          <TrafficChart data={trafficData} />
        </div>
      </div>
      <div className={styles.activitySection}>
        <ActivityFeed data={activityData} />
      </div>
    </div>
  );
}
