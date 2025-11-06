
import React from 'react';
import { Inquiry } from '../types';

const mockInquiries: Inquiry[] = [
  { id: 1, clientName: 'Innovate Corp', email: 'contact@innovate.com', service: 'Full Rebrand', status: 'New', receivedDate: '2023-10-28' },
  { id: 2, clientName: 'The Grind Cafe', email: 'hello@thegrind.cafe', service: 'Menu Design', status: 'Contacted', receivedDate: '2023-10-27' },
  { id: 3, clientName: 'EcoWear Apparel', email: 'sustainability@ecowear.co', service: 'Social Media Graphics', status: 'In Progress', receivedDate: '2023-10-25' },
  { id: 4, clientName: 'FutureAI', email: 'ceo@futureai.io', service: 'Website UI/UX', status: 'New', receivedDate: '2023-10-28' },
  { id: 5, clientName: 'Local Books', email: 'manager@localbooks.com', service: 'Book Cover Design', status: 'Closed', receivedDate: '2023-09-15' },
];

const statusColorMap = {
  New: 'bg-indigo-500 text-indigo-100',
  Contacted: 'bg-cyan-500 text-cyan-100',
  'In Progress': 'bg-amber-500 text-amber-100',
  Closed: 'bg-gray-500 text-gray-100',
};

export const Inquiries: React.FC = () => {
  return (
    <div className="lg:pl-36 max-w-5xl mx-auto animate-fade-in">
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-brand-text-primary">Inquiries</h1>
            <p className="text-brand-text-secondary mt-2">Manage incoming project requests from potential clients.</p>
        </header>

         <div className="bg-brand-secondary rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-brand-primary">
                    <thead className="bg-brand-primary">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Client Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Service Needed</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-text-secondary uppercase tracking-wider">Received</th>
                            <th scope="col" className="relative px-6 py-3"><span className="sr-only">Action</span></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-primary">
                        {mockInquiries.map((inquiry) => (
                            <tr key={inquiry.id} className="hover:bg-brand-primary/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-brand-text-primary">{inquiry.clientName}</div>
                                    <div className="text-sm text-brand-text-secondary">{inquiry.email}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text-secondary">{inquiry.service}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColorMap[inquiry.status]}`}>
                                        {inquiry.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text-secondary">{inquiry.receivedDate}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <a href="#" className="text-brand-accent hover:text-brand-accent-hover">View</a>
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
