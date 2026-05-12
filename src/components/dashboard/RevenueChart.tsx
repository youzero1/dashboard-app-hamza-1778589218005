import styles from './RevenueChart.module.css';
import type { ChartDataPoint } from '@/types';

type RevenueChartProps = {
  data: ChartDataPoint[];
};

export default function RevenueChart({ data }: RevenueChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Revenue Overview</h3>
        <span className={styles.subtitle}>Monthly revenue for the current year</span>
      </div>
      <div className={styles.chartContainer}>
        <div className={styles.chart}>
          {data.map((point) => {
            const heightPercent = (point.value / maxValue) * 100;
            return (
              <div key={point.label} className={styles.barGroup}>
                <div className={styles.barWrap}>
                  <div
                    className={styles.bar}
                    style={{ height: `${heightPercent}%` }}
                    title={`$${point.value.toLocaleString()}`}
                  />
                </div>
                <span className={styles.barLabel}>{point.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
