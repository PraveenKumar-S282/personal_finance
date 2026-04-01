import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  amount: number;
  icon: LucideIcon;
  trend?: string;
  trendType?: 'up' | 'down';
  color: string;
  gradient: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  title, amount, icon: Icon, trend, trendType, color, gradient
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 shadow-sm shine"
      style={{ boxShadow: '0 2px 12px -4px rgba(0,0,0,0.08), 0 8px 32px -8px rgba(0,0,0,0.06)' }}
    >
      {/* Background accent blob */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 blur-2xl"
        style={{ background: gradient }}
      />

      <div className="flex justify-between items-start mb-5">
        <div
          className="p-3.5 rounded-2xl"
          style={{ background: `${color}18` }}
        >
          <Icon className="w-7 h-7" style={{ color }} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-sm font-bold px-3 py-1 rounded-full ${
            trendType === 'up'
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
              : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
          }`}>
            {trendType === 'up'
              ? <TrendingUp className="w-3.5 h-3.5" />
              : <TrendingDown className="w-3.5 h-3.5" />}
            {trend}
          </div>
        )}
      </div>

      <div>
        <p className="text-base font-semibold text-muted-foreground">{title}</p>
        <p className="text-3xl lg:text-4xl font-black mt-1.5 tracking-tight">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)}
        </p>
      </div>

      {/* Bottom accent bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-60"
        style={{ background: gradient }}
      />
    </motion.div>
  );
};

export default SummaryCard;
