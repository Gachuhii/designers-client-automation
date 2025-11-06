
import React from 'react';
import { Page } from '../App';
import { DashboardIcon, WandIcon, CampaignIcon, InquiryIcon, PortfolioIcon } from './icons';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<{
  page: Page;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  icon: React.ReactNode;
  label: string;
}> = ({ page, currentPage, setCurrentPage, icon, label }) => {
  const isActive = currentPage === page;
  return (
    <button
      onClick={() => setCurrentPage(page)}
      className={`flex items-center justify-center sm:justify-start w-12 sm:w-full h-12 rounded-lg transition-colors duration-200 group relative ${
        isActive ? 'bg-brand-accent text-white' : 'text-brand-text-secondary hover:bg-brand-secondary hover:text-brand-text-primary'
      }`}
    >
      {icon}
      <span className="absolute left-full ml-4 px-2 py-1 bg-brand-secondary text-brand-text-primary text-sm rounded-md scale-0 group-hover:scale-100 transition-transform origin-left sm:hidden">
        {label}
      </span>
      <span className="hidden sm:block ml-4 font-medium">{label}</span>
    </button>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { page: 'dashboard' as Page, icon: <DashboardIcon className="w-6 h-6"/>, label: 'Dashboard' },
    { page: 'generator' as Page, icon: <WandIcon className="w-6 h-6"/>, label: 'Generator' },
    { page: 'campaigns' as Page, icon: <CampaignIcon className="w-6 h-6"/>, label: 'Campaigns' },
    { page: 'inquiries' as Page, icon: <InquiryIcon className="w-6 h-6"/>, label: 'Inquiries' },
    { page: 'portfolio' as Page, icon: <PortfolioIcon className="w-6 h-6"/>, label: 'Portfolio' },
  ];

  return (
    <nav className="fixed top-0 left-0 h-full w-16 sm:w-20 lg:w-56 bg-brand-secondary p-2 sm:p-3 lg:p-4 flex flex-col items-center sm:items-stretch z-10">
      <div className="flex items-center justify-center mb-10 text-brand-accent">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a9 9 0 0 1 9 9 9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9z"/><path d="M12 8v4l2 2"/><path d="M8 3.5l-2 2"/><path d="M16 3.5l2 2"/></svg>
        <span className="hidden lg:block text-xl font-bold ml-2 text-brand-text-primary">ClientFlow</span>
      </div>
      <div className="flex flex-col space-y-3">
        {navItems.map(item => (
          <NavItem
            key={item.page}
            page={item.page}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </div>
    </nav>
  );
};
