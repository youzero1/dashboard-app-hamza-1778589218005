import styles from './TrafficChart.module.css';
import type { ChartDataPoint } from '@/types';

type TrafficChartProps = {
  data: ChartDataPoint[];
};

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

export default function TrafficChart({ data }: TrafficChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Traffic Sources</h3>
        <span className={styles.subtitle}>Where your visitors come from</span>
      </div>
      <div className={styles.list}>
        {data.map((item, index) => {
          const percent = Math.round((item.value / total) * 100);
          return (
            <div key={item.label} className={styles.row}>
              <div className={styles.rowLeft}>
                <span
                  className={styles.dot}
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className={styles.label}>{item.label}</span>
              </div>
              <div className={styles.rowRight}>
                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressFill}
                    style={{
                      width: `${percent}%`,
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  />
                </div>
                <span className={styles.percent}>{percent}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
