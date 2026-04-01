export type TransactionType = 'income' | 'expense';

export type Transaction = {
  id: string;
  date: string;
  amount: number;
  category: string;
  description: string;
  type: TransactionType;
};

export type Role = 'admin' | 'viewer';

export type AppState = {
  transactions: Transaction[];
  role: Role;
  searchQuery: string;
  categoryFilter: string;
  typeFilter: 'all' | TransactionType;
  dateRange: {
    from: string;
    to: string;
  };
};
