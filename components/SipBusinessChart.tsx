import React from 'react';

const SipBusinessChart: React.FC = () => {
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

        const { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } = (window as any).Recharts;

        const data = [
            { name: 'Mar', uv: 1.6, pv: 115 },
            { name: 'Apr', uv: 1.6, pv: 105 },
            { name: 'May', uv: 1.6, pv: 105 },
            { name: 'Jun', uv: 1.6, pv: 105 },
        ];
        
        // Custom tooltip to prevent rendering on empty data points
        const CustomTooltip = ({ active, payload, label }: any) => {
          if (active && payload && payload.length) {
             if (label === 'Mar') {
                return (
                  <div className="bg-white p-2 border border-gray-300 rounded shadow-lg">
                    <p className="label">{`${label}`}</p>
                    <p className="text-blue-500">{`Value : ${payload[0].value}`}</p>
                    <p className="text-red-500">{`Trend : ${payload[1].value}`}</p>
                  </div>
                );
            }
          }
          return null;
        };

        return (
            <div className="w-full h-64">
                <ResponsiveContainer>
                    <ComposedChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis yAxisId="left" orientation="left" stroke="#8884d8" tick={{ fontSize: 12 }} domain={[0, 2.4]} />
                        <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" tick={{ fontSize: 12 }} domain={[90, 120]} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="uv" yAxisId="left" fill="#59a1f2" barSize={20} />
                        <Line type="monotone" yAxisId="right" dataKey="pv" stroke="#f47174" strokeWidth={2} dot={false} 
                            points={[
                                { x: 'Mar', y: 115 }, 
                                { x: 'Apr', y: 92 },
                            ]}
                         />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        );
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 lg:col-span-1">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm text-gray-700">SIP BUSINESS CHART</h3>
                 <a href="#" className="no-print text-xs text-red-500 border border-red-200 bg-red-50 rounded px-2 py-1 hover:bg-red-100">View Report</a>
            </div>
            {renderChart()}
        </div>
    );
};

export default SipBusinessChart;