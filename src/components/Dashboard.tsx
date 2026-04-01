import React from 'react';
import { Wallet, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SummaryCard from './SummaryCard';
import { BalanceTrend, SpendingBreakdown } from './Charts';
import Insights from './Insights';

const Dashboard: React.FC = () => {
  const { 
    totalBalance, 
    totalIncome, 
    totalExpenses
  } = useApp();

  return (
    <div className="space-y-8 pb-14">

      {/* Page Title */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-black tracking-tight">
          Financial <span className="gradient-text">Overview</span>
        </h1>
        <p className="text-muted-foreground mt-1.5 text-base font-medium">
          Here's a real-time snapshot of your finances.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Balance"
          amount={totalBalance}
          icon={Wallet}
          trend="+2.5%"
          trendType="up"
          color="#7c3aed"
          gradient="linear-gradient(135deg, #7c3aed, #a855f7)"
        />
        <SummaryCard
          title="Monthly Income"
          amount={totalIncome}
          icon={TrendingUp}
          trend="+12%"
          trendType="up"
          color="#059669"
          gradient="linear-gradient(135deg, #059669, #34d399)"
        />
        <SummaryCard
          title="Monthly Expenses"
          amount={totalExpenses}
          icon={TrendingDown}
          trend="-4%"
          trendType="down"
          color="#e11d48"
          gradient="linear-gradient(135deg, #e11d48, #fb7185)"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dashboard-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-violet-100 dark:bg-violet-900/30">
                  <Clock className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                </span>
                Balance Trend
              </h3>
              <p className="text-sm text-muted-foreground mt-1 ml-11">Cumulative balance over time</p>
            </div>
            <select className="bg-accent/40 border border-border text-sm font-semibold px-3 py-2 rounded-xl focus:ring-2 focus:ring-violet-500 focus:outline-none cursor-pointer">
              <option>Last 30 days</option>
              <option>Last 6 months</option>
              <option>Last year</option>
            </select>
          </div>
          <BalanceTrend />
        </div>

        <div className="dashboard-card">
          <div className="mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-rose-100 dark:bg-rose-900/30">
                <TrendingDown className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              </span>
              Spending Breakdown
            </h3>
            <p className="text-sm text-muted-foreground mt-1 ml-11">By category this month</p>
          </div>
          <SpendingBreakdown />
        </div>
      </div>

      {/* Insights */}
      <Insights />

    </div>
  );
};

export default Dashboard;
