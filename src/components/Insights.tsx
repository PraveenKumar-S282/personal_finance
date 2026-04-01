import React from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, AlertCircle, CheckCircle2, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const colorMap: Record<string, { bg: string; icon: string; border: string }> = {
  rose:    { bg: 'bg-rose-50 dark:bg-rose-950/20',    icon: 'text-rose-600 dark:text-rose-400',    border: 'border-rose-200/60 dark:border-rose-800/30' },
  indigo:  { bg: 'bg-violet-50 dark:bg-violet-950/20', icon: 'text-violet-600 dark:text-violet-400', border: 'border-violet-200/60 dark:border-violet-800/30' },
  emerald: { bg: 'bg-emerald-50 dark:bg-emerald-950/20', icon: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-200/60 dark:border-emerald-800/30' },
};

const Insights: React.FC = () => {
  const { transactions, totalIncome, totalExpenses } = useApp();

  const insights = React.useMemo(() => {
    if (transactions.length === 0) return [];
    const results = [];

    const expenses = transactions.filter(t => t.type === 'expense');
    const categories: Record<string, number> = {};
    expenses.forEach(t => { categories[t.category] = (categories[t.category] || 0) + t.amount; });

    const highestCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];
    if (highestCategory) {
      results.push({
        title: 'Top Spending Category',
        message: `You spent the most on ${highestCategory[0]} — $${highestCategory[1].toFixed(2)} this month.`,
        icon: AlertCircle,
        color: 'rose',
      });
    }

    if (totalIncome > 0) {
      const savingsRate = ((totalIncome - totalExpenses) / totalIncome) * 100;
      results.push({
        title: 'Savings Rate',
        message: `You're saving ${savingsRate.toFixed(1)}% of income. ${savingsRate > 20 ? '🎉 Excellent work!' : 'Aim for 20%+ to build wealth.'}`,
        icon: TrendingUp,
        color: 'indigo',
      });
    }

    results.push({
      title: 'Monthly Activity',
      message: `${transactions.length} transactions recorded. Tracking consistently helps you spot patterns.`,
      icon: CheckCircle2,
      color: 'emerald',
    });

    return results;
  }, [transactions, totalIncome, totalExpenses]);

  return (
    <div>
      <h2 className="text-xl font-bold flex items-center gap-2.5 mb-4">
        <span className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/30">
          <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        </span>
        AI Insights
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {insights.map((insight, index) => {
          const colors = colorMap[insight.color] ?? colorMap.indigo;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`flex gap-4 p-5 rounded-2xl border ${colors.bg} ${colors.border}`}
            >
              <div className={`p-2.5 rounded-xl bg-white/70 dark:bg-black/20 shadow-sm flex-shrink-0 ${colors.icon}`}>
                <insight.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold">{insight.title}</h4>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{insight.message}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Insights;
