import React from 'react';

const MonthlyMisChart: React.FC = () => {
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

    const renderChart = () => {
        if (!rechartsLoaded) {
            return (
                <div className="w-full h-64 flex items-center justify-center text-gray-500">
                    <div className="animate-pulse">Loading Chart...</div>
                </div>
            );
        }

        const { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } = (window as any).Recharts;

        const data = [
          { name: 'Mar', a: 0.3, b: 0.25, c: -0.1 },
          { name: 'Apr', a: 0.2, b: 0.4, c: -0.2 },
          { name: 'May', a: 0.4, b: 0.5, c: 0.1 },
          { name: 'Jun', a: 0.1, b: 0.2, c: 0.05 },
        ];

        const formatYAxis = (tickItem: number) => {
            return `${tickItem.toFixed(2)} Cr`;
        }

        return (
            <div className="w-full h-64">
                <ResponsiveContainer>
                    <AreaChart data={data} margin={{ top: 5, right: 20, left: -25, bottom: 5 }}>
                        <defs>
                            <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f47174" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#f47174" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorC" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis tickFormatter={formatYAxis} tick={{ fontSize: 12 }} domain={[-0.2, 0.6]} />
                        <Tooltip formatter={(value: number) => `${value.toFixed(2)} Cr`} />
                        <Area type="monotone" dataKey="a" stroke="#f47174" fill="url(#colorA)" strokeWidth={2} />
                        <Area type="monotone" dataKey="b" stroke="#82ca9d" fill="url(#colorB)" strokeWidth={2} />
                        <Area type="monotone" dataKey="c" stroke="#8884d8" fill="url(#colorC)" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        );
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 lg:col-span-1">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm text-gray-700">MONTHLY MIS</h3>
                 <a href="#" className="no-print text-xs text-red-500 border border-red-200 bg-red-50 rounded px-2 py-1 hover:bg-red-100">View Report</a>
            </div>
            {renderChart()}
        </div>
    );
};

export default MonthlyMisChart;