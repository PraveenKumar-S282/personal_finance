import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUpRight, ArrowDownLeft, Trash2, Edit2, Inbox, ChevronUp, ChevronDown } from 'lucide-react';

type SortKey = 'date' | 'amount';
type SortOrder = 'asc' | 'desc';

const TransactionsTable: React.FC = () => {
  const { filteredTransactions, role, deleteTransaction } = useApp();
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const sortedTransactions = useMemo(() => {
    return [...filteredTransactions].sort((a, b) => {
      if (sortKey === 'date') {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      } else {
        return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
    });
  }, [filteredTransactions, sortKey, sortOrder]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  if (filteredTransactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground rounded-2xl border border-dashed border-border/60 bg-accent/10">
        <Inbox className="w-12 h-12 mb-4 opacity-30" />
        <p className="text-base font-bold">No transactions found</p>
        <p className="text-sm mt-1 opacity-70">Try adjusting your search or add a new transaction.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-7 px-7">
      <table className="w-full text-left border-collapse" style={{ fontSize: '0.95rem' }}>
        <thead>
          <tr className="border-b border-border/60">
            <th 
              className="pb-4 pt-1 font-bold text-xs uppercase tracking-widest text-muted-foreground cursor-pointer group"
              onClick={() => toggleSort('date')}
            >
              <div className="flex items-center gap-1">
                Transaction
                {sortKey === 'date' ? (
                  sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                ) : <div className="w-3 h-3 opacity-0 group-hover:opacity-100"><ChevronDown className="w-3 h-3" /></div>}
              </div>
            </th>
            <th className="pb-4 pt-1 font-bold text-xs uppercase tracking-widest text-muted-foreground">Category</th>
            <th 
              className="pb-4 pt-1 font-bold text-xs uppercase tracking-widest text-muted-foreground text-right cursor-pointer group"
              onClick={() => toggleSort('amount')}
            >
              <div className="flex items-center justify-end gap-1">
                Amount
                {sortKey === 'amount' ? (
                  sortOrder === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                ) : <div className="w-3 h-3 opacity-0 group-hover:opacity-100"><ChevronDown className="w-3 h-3" /></div>}
              </div>
            </th>
            <th className="pb-4 pt-1 font-bold text-xs uppercase tracking-widest text-muted-foreground text-center">Type</th>
            {role === 'admin' && (
              <th className="pb-4 pt-1 font-bold text-xs uppercase tracking-widest text-muted-foreground text-right">Actions</th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {sortedTransactions.map((t) => (
            <tr key={t.id} className="group hover:bg-accent/25 transition-colors">
              <td className="py-4">
                <div className="flex items-center gap-3.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    t.type === 'income'
                      ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                      : 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'
                  }`}>
                    {t.type === 'income'
                      ? <ArrowUpRight className="w-4.5 h-4.5" />
                      : <ArrowDownLeft className="w-4.5 h-4.5" />}
                  </div>
                  <div>
                    <div className="font-semibold text-[0.95rem]">{t.description}</div>
                    <div className="text-sm text-muted-foreground mt-0.5 font-medium">{t.date}</div>
                  </div>
                </div>
              </td>
              <td className="py-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-secondary border border-border/50 text-secondary-foreground">
                  {t.category}
                </span>
              </td>
              <td className="py-4 text-right">
                <span className={`text-base font-black ${
                  t.type === 'income'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}>
                  {t.type === 'income' ? '+' : '−'}
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(t.amount)}
                </span>
              </td>
              <td className="py-4 text-center">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                  t.type === 'income'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    t.type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'
                  }`} />
                  {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                </span>
              </td>
              {role === 'admin' && (
                <td className="py-4 text-right">
                  <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-2 hover:bg-violet-50 dark:hover:bg-violet-900/20 rounded-xl text-muted-foreground hover:text-violet-600 transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteTransaction(t.id)}
                      className="p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl text-muted-foreground hover:text-rose-600 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionsTable;
