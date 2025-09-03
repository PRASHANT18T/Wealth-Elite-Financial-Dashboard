
import React from 'react';

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, isPositive }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between">
            <div className="flex justify-between items-start">
                <span className="text-gray-500 text-sm">{title}</span>
                <a href="#" className="no-print text-xs text-red-500 border border-red-200 bg-red-50 rounded px-2 py-1 hover:bg-red-100">View Report</a>
            </div>
            <div className="flex justify-between items-end mt-2">
                <div>
                    <p className="text-3xl font-bold text-brand-dark">{value}</p>
                    <div className={`flex items-center text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            {isPositive ? <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" /> : <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-3.707-7.293l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414z" clipRule="evenodd" />}
                        </svg>
                        <span>{change}</span>
                    </div>
                </div>
                <a href="#" className="no-print text-xs text-green-600 font-semibold flex items-center">
                    View Trend
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </a>
            </div>
        </div>
    );
};

export default StatCard;
