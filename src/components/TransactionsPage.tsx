import React from 'react';
import { useApp } from '../context/AppContext';
import TransactionsTable from './TransactionsTable';
import { Search, Plus, Download, ArrowLeftRight, ArrowLeft } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import TransactionForm from './TransactionForm';

const TransactionsPage: React.FC = () => {
  const { 
    transactions, 
    role, 
    searchQuery, 
    setSearchQuery,
    typeFilter,
    setTypeFilter,
    categoryFilter,
    setCategoryFilter,
    setActiveTab
  } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);

  const handleExport = () => {
    const headers = ['Date', 'Description', 'Amount', 'Category', 'Type'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => `${t.date},"${t.description}",${t.amount},${t.category},${t.type}`)
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `finance_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-page">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className="p-2 lg:hidden hover:bg-accent/60 rounded-xl transition-colors -ml-2"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-3xl lg:text-4xl font-black tracking-tight">
              All <span className="gradient-text">Transactions</span>
            </h1>
            <p className="text-muted-foreground mt-1.5 text-base font-medium">
              Manage and track every dollar with precision.
            </p>
          </div>
        </div>

      </div>

      {/* Filters Card */}
      <div className="dashboard-card pt-0 px-0 overflow-visible border-none bg-transparent shadow-none">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 bg-card p-4 rounded-2xl border border-border shadow-sm">
          <div className="relative group flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-violet-500 transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions..."
              className="bg-accent/30 border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-violet-500 focus:outline-none w-full transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">

            <select 
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="flex-1 lg:flex-none bg-accent/30 border border-border text-sm font-semibold px-3 py-2.5 rounded-xl focus:ring-2 focus:ring-violet-500 focus:outline-none cursor-pointer min-w-[120px]"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="flex-1 lg:flex-none bg-accent/30 border border-border text-sm font-semibold px-3 py-2.5 rounded-xl focus:ring-2 focus:ring-violet-500 focus:outline-none cursor-pointer min-w-[140px]"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 lg:ml-auto w-full lg:w-auto">
            <button
              onClick={handleExport}
              className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold border border-border rounded-xl hover:bg-accent/60 transition-all shadow-sm"
              title="Export as CSV"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>

            {role === 'admin' && (
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex-1 lg:flex-none btn-primary justify-center"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Transaction</span>
                <span className="sm:hidden">Add</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="dashboard-card">
        <div className="mb-6 flex items-center gap-2.5">
           <div className="p-2 rounded-xl bg-violet-100 dark:bg-violet-900/30">
            <ArrowLeftRight className="w-5 h-5 text-violet-600 dark:text-violet-400" />
          </div>
          <h2 className="text-xl font-bold">Transaction History</h2>
          <span className="ml-auto text-sm font-bold bg-accent px-3 py-1 rounded-full text-muted-foreground">
            {transactions.length} total
          </span>
        </div>
        
        <TransactionsTable />
      </div>

      {isAddModalOpen && (
        <React.Suspense fallback={null}>
          <TransactionForm onClose={() => setIsAddModalOpen(false)} />
        </React.Suspense>
      )}
    </div>
  );
};

export default TransactionsPage;
