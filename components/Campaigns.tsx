
import React from 'react';
import { Campaign } from '../types';

const mockCampaigns: Campaign[] = [
  { id: 1, name: 'Q4 Tech Startup Outreach', targetAudience: 'Early-stage tech startups', status: 'Active', startDate: '2023-10-01' },
  { id: 2, name: 'Local Cafe & Restaurant Push', targetAudience: 'Local eateries', status: 'Active', startDate: '2023-10-15' },
  { id: 3, name: 'International E-commerce Brands', targetAudience: 'Shopify-based clothing brands', status: 'Planning', startDate: '2023-11-01' },
  { id: 4, name: 'Summer Music Festival Promo', targetAudience: 'Event organizers', status: 'Completed', startDate: '2023-06-01' },
  { id: 5, name: 'Non-profit Branding Initiative', targetAudience: 'Environmental charities', status: 'Paused', startDate: '2023-09-05' },
];

const statusColorMap = {
  Active: 'bg-green-500 text-green-100',
  Planning: 'bg-blue-500 text-blue-100',
  Completed: 'bg-gray-500 text-gray-100',
  Paused: 'bg-yellow-500 text-yellow-100',
};

export const Campaigns: React.FC = () => {
  return (
    <div className="lg:pl-36 max-w-5xl mx-auto animate-fade-in">
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-brand-text-primary">Campaigns</h1>
            <p className="text-brand-text-secondary mt-2">Track and manage your client outreach initiatives.</p>
        </header>

        <div className="bg-brand-secondary rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-primary">
                    <thead className="bg-brand-primary">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Campaign Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Target Audience</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Start Date</th>
                            <th scope="col" className="relative px-6 py-3"><span className="sr-only">Edit</span></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-primary">
                        {mockCampaigns.map((campaign) => (
                            <tr key={campaign.id} className="hover:bg-brand-primary/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-text-primary">{campaign.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text-secondary">{campaign.targetAudience}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColorMap[campaign.status]}`}>
                                        {campaign.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text-secondary">{campaign.startDate}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <a href="#" className="text-brand-accent hover:text-brand-accent-hover">View Details</a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};
