import { DollarSign, Users, ShoppingCart, Activity } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './StatCard.module.css';
import type { StatCardData } from '@/types';

type StatCardProps = {
  data: StatCardData;
};

function getIcon(icon: string): React.ReactNode {
  switch (icon) {
    case 'dollar-sign':
      return <DollarSign size={22} />;
    case 'users':
      return <Users size={22} />;
    case 'shopping-cart':
      return <ShoppingCart size={22} />;
    case 'activity':
      return <Activity size={22} />;
    default:
      return <Activity size={22} />;
  }
}

export default function StatCard({ data }: StatCardProps) {
  const isPositive = data.change >= 0;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>{data.title}</span>
        <div className={clsx(styles.iconWrap, styles[data.color])}>
          {getIcon(data.icon)}
        </div>
      </div>
      <div className={styles.value}>{data.value}</div>
      <div className={styles.footer}>
        <span className={clsx(styles.change, isPositive ? styles.positive : styles.negative)}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isPositive ? '+' : ''}{data.change}%
        </span>
        <span className={styles.changeLabel}>{data.changeLabel}</span>
      </div>
    </div>
  );
}
