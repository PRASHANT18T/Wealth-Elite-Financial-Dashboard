import React from 'react';
import type { TimeFilter, TransactionData } from '../types';

interface TransactionCardProps {
    icon: React.ReactNode;
    title: string;
    count: number;
    amount: string;
}

const TransactionCard: React.FC<TransactionCardProps> = ({ icon, title, count, amount }) => (
    <div className="flex items-center space-x-3 p-2">
        <div className="text-red-500 bg-red-100 p-2 rounded-md">{icon}</div>
        <div>
            <p className="text-sm text-gray-800 font-semibold">{count} {title}</p>
            <p className="text-xs text-gray-500">{amount} INR</p>
        </div>
    </div>
);


const NewSipCard: React.FC<{count: number; amount: string}> = ({count, amount}) => {
    const [rechartsLoaded, setRechartsLoaded] = React.useState(!!(window as any).Recharts);

    React.useEffect(() => {
        if (rechartsLoaded) return;
        
        const intervalId = setInterval(() => {
            if ((window as any).Recharts) {
                setRechartsLoaded(true);
                clearInterval(intervalId);
            }
        }, 100);

        return () => clearInterval(intervalId);
    }, [rechartsLoaded]);

    if (!rechartsLoaded) {
        return (
            <div className="flex items-center space-x-3 p-2">
                <div className="w-12 h-12 bg-gray-200 rounded animate-pulse"></div>
                <div>
                     <p className="text-sm text-gray-800 font-semibold">{count} New SIP</p>
                    <p className="text-xs text-gray-500">{amount} INR</p>
                </div>
            </div>
        );
    }
    
    const { LineChart, Line, XAxis, YAxis, ResponsiveContainer } = (window as any).Recharts;
    const data = [
        { name: 'A', uv: 400 }, { name: 'B', uv: 300 }, { name: 'C', uv: 600 },
        { name: 'D', uv: 200 }, { name: 'E', uv: 500 }, { name: 'F', uv: 300 },
    ];
    return (
         <div className="flex items-center space-x-3 p-2">
            <div className="w-12 h-12">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <XAxis hide={true} axisLine={false} tickLine={false} />
                        <YAxis hide={true} axisLine={false} tickLine={false} domain={['dataMin - 100', 'dataMax + 100']} />
                        <Line type="monotone" dataKey="uv" stroke="#dc2626" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="pv" stroke="#9ca3af" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <div>
                 <p className="text-sm text-gray-800 font-semibold">{count} New SIP</p>
                <p className="text-xs text-gray-500">{amount} INR</p>
            </div>
        </div>
    );
};


const mockData: Record<TimeFilter, TransactionData> = {
    '3 Days': { purchases: { count: 0, amount: '0.00' }, redemptions: { count: 0, amount: '0.00' }, rejected: { count: 0, amount: '0.00' }, sipRejected: { count: 0, amount: '0.00' }, newSip: { count: 0, amount: '0.00' } },
    '7 Days': { purchases: { count: 5, amount: '12,500.00' }, redemptions: { count: 2, amount: '5,000.00' }, rejected: { count: 1, amount: '1,000.00' }, sipRejected: { count: 0, amount: '0.00' }, newSip: { count: 3, amount: '7,500.00' } },
    '10 Days': { purchases: { count: 8, amount: '21,000.00' }, redemptions: { count: 3, amount: '8,200.00' }, rejected: { count: 1, amount: '1,000.00' }, sipRejected: { count: 1, amount: '2,500.00' }, newSip: { count: 5, amount: '12,500.00' } },
    '30 Days': { purchases: { count: 25, amount: '89,000.00' }, redemptions: { count: 12, amount: '45,000.00' }, rejected: { count: 4, amount: '13,000.00' }, sipRejected: { count: 2, amount: '5,000.00' }, newSip: { count: 15, amount: '42,500.00' } },
};


const TransactionInfo: React.FC<{ activeFilter: TimeFilter; setActiveFilter: (filter: TimeFilter) => void; }> = ({ activeFilter, setActiveFilter }) => {
    const filters: TimeFilter[] = ['3 Days', '7 Days', '10 Days', '30 Days'];
    const data = mockData[activeFilter];

    const icons = {
        purchases: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
        redemptions: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>,
        rejected: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>,
        sipRejected: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" /></svg>,
    };
    
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-1 border border-gray-200 rounded-md p-0.5">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`no-print text-xs font-semibold px-3 py-1.5 rounded-md transition-colors ${
                                activeFilter === filter ? 'bg-brand-red text-white shadow' : 'text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
                <a href="#" className="no-print text-xs text-red-500 border border-red-200 bg-red-50 rounded px-2 py-1 hover:bg-red-100">View Report</a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 divide-x divide-gray-200">
                <TransactionCard icon={icons.purchases} title="Purchases" count={data.purchases.count} amount={data.purchases.amount} />
                <TransactionCard icon={icons.redemptions} title="Redemptions" count={data.redemptions.count} amount={data.redemptions.amount} />
                <TransactionCard icon={icons.rejected} title="Rej. Transactions" count={data.rejected.count} amount={data.rejected.amount} />
                <TransactionCard icon={icons.sipRejected} title="SIP Rejections" count={data.sipRejected.count} amount={data.sipRejected.amount} />
                <NewSipCard count={data.newSip.count} amount={data.newSip.amount} />
            </div>
        </div>
    );
};

export default TransactionInfo;