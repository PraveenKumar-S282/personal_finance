import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TransactionsPage from './components/TransactionsPage';

const AppContentSection: React.FC = () => {
  const { activeTab } = useApp();
  
  return (
    <Layout>
      {activeTab === 'dashboard' ? <Dashboard /> : <TransactionsPage />}
    </Layout>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContentSection />
    </AppProvider>
  );
}

export default App;
