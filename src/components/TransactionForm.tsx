import React, { useState } from 'react';
import { X, PlusCircle, Calendar, Tag, DollarSign, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import type { TransactionType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface TransactionFormProps {
  onClose: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onClose }) => {
  const { addTransaction } = useApp();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: CATEGORIES[0],
    type: 'expense' as TransactionType,
    date: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;
    addTransaction({
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
      date: formData.date,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          className="bg-card w-full max-w-md rounded-3xl shadow-2xl border border-border overflow-hidden"
        >
          {/* Modal Header */}
          <div className="px-7 py-5 border-b border-border/60 flex items-center justify-between bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/20 dark:to-purple-950/20">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-violet-100 dark:bg-violet-900/40">
                <PlusCircle className="w-5 h-5 text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <h3 className="font-black text-lg leading-none">Add Transaction</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Record a new income or expense</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 hover:bg-accent/60 rounded-xl transition-colors text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-7 space-y-5">

            {/* Type Toggle */}
            <div className="grid grid-cols-2 gap-2 p-1.5 bg-accent/30 rounded-2xl">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'expense' })}
                className={`py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                  formData.type === 'expense'
                    ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                    : 'hover:bg-accent/60 text-muted-foreground'
                }`}
              >
                💸 Expense
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'income' })}
                className={`py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                  formData.type === 'income'
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                    : 'hover:bg-accent/60 text-muted-foreground'
                }`}
              >
                💰 Income
              </button>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                <FileText className="w-4 h-4" /> Description
              </label>
              <input
                required
                type="text"
                placeholder="e.g., Grocery Shopping"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="form-input"
              />
            </div>

            {/* Amount + Date */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                  <DollarSign className="w-4 h-4" /> Amount
                </label>
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Date
                </label>
                <input
                  required
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-muted-foreground flex items-center gap-2">
                <Tag className="w-4 h-4" /> Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="form-input"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button type="submit" className="btn-primary w-full justify-center py-4 text-base rounded-2xl">
                Save Transaction
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TransactionForm;
