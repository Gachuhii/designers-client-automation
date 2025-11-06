
import React from 'react';
import { Page } from '../App';
// FIX: Import `PortfolioIcon` to resolve reference error.
import { WandIcon, CampaignIcon, InquiryIcon, PortfolioIcon } from './icons';

interface DashboardProps {
    setActivePage: (page: Page) => void;
}

const StatCard: React.FC<{ title: string, value: string, icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-brand-secondary p-6 rounded-xl flex items-center space-x-4">
        <div className="bg-brand-primary p-3 rounded-lg">
            {icon}
        </div>
        <div>
            <p className="text-brand-text-secondary text-sm">{title}</p>
            <p className="text-2xl font-bold text-brand-text-primary">{value}</p>
        </div>
    </div>
);

const ActionCard: React.FC<{ title: string, description: string, buttonText: string, onClick: () => void, icon: React.ReactNode }> = ({ title, description, buttonText, onClick, icon }) => (
    <div className="bg-brand-secondary p-6 rounded-xl flex flex-col">
        <div className="flex items-center mb-4">
            <div className="bg-brand-accent p-2 rounded-lg mr-4">
                {icon}
            </div>
            <h3 className="text-lg font-semibold text-brand-text-primary">{title}</h3>
        </div>
        <p className="text-brand-text-secondary mb-6 flex-grow">{description}</p>
        <button onClick={onClick} className="mt-auto bg-brand-accent hover:bg-brand-accent-hover text-white font-bold py-2 px-4 rounded-lg transition-colors w-full">
            {buttonText}
        </button>
    </div>
);


export const Dashboard: React.FC<DashboardProps> = ({ setActivePage }) => {
  return (
    <div className="lg:pl-36 animate-fade-in">
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-brand-text-primary">Welcome, Designer!</h1>
            <p className="text-brand-text-secondary mt-2">Here's a snapshot of your client acquisition progress.</p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatCard title="New Leads This Month" value="12" icon={<InquiryIcon className="w-6 h-6 text-brand-accent"/>} />
            <StatCard title="Active Campaigns" value="3" icon={<CampaignIcon className="w-6 h-6 text-brand-accent"/>} />
            <StatCard title="Portfolio Views" value="1.2k" icon={<PortfolioIcon className="w-6 h-6 text-brand-accent"/>} />
        </section>

        <section>
            <h2 className="text-2xl font-bold text-brand-text-primary mb-6">Get Started</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ActionCard 
                    title="Generate New Strategy"
                    description="Use AI to create a tailored client acquisition strategy for a new target audience."
                    buttonText="Start Generating"
                    onClick={() => setActivePage('generator')}
                    icon={<WandIcon className="w-6 h-6 text-white"/>}
                />
                 <ActionCard 
                    title="Manage Campaigns"
                    description="View and track your ongoing outreach campaigns and their performance."
                    buttonText="View Campaigns"
                    onClick={() => setActivePage('campaigns')}
                    icon={<CampaignIcon className="w-6 h-6 text-white"/>}
                />
                 <ActionCard 
                    title="Review Inquiries"
                    description="Check new client inquiries and manage your communication pipeline."
                    buttonText="See Inquiries"
                    onClick={() => setActivePage('inquiries')}
                    icon={<InquiryIcon className="w-6 h-6 text-white"/>}
                />
            </div>
        </section>
    </div>
  );
};