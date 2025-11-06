
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { StrategyGenerator } from './components/StrategyGenerator';
import { Campaigns } from './components/Campaigns';
import { Inquiries } from './components/Inquiries';
import { Portfolio } from './components/Portfolio';

export type Page = 'dashboard' | 'generator' | 'campaigns' | 'inquiries' | 'portfolio';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard setActivePage={setCurrentPage}/>;
      case 'generator':
        return <StrategyGenerator />;
      case 'campaigns':
        return <Campaigns />;
      case 'inquiries':
        return <Inquiries />;
      case 'portfolio':
        return <Portfolio />;
      default:
        return <Dashboard setActivePage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-primary">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 ml-16 sm:ml-20">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
