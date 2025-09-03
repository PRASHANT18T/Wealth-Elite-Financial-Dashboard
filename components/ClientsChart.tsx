
import React from 'react';

interface BubbleProps {
    size: string;
    bgColor: string;
    position: string;
    value: number;
    textSize: string;
}

const Bubble: React.FC<BubbleProps> = ({ size, bgColor, position, value, textSize }) => (
    <div className={`absolute ${position} ${size} ${bgColor} rounded-full flex items-center justify-center text-white font-bold ${textSize} shadow-lg border-4 border-white transform`}>
        {value}
    </div>
);

const LegendItem: React.FC<{ color: string; label: string }> = ({ color, label }) => (
    <div className="flex items-center space-x-2">
        <span className={`w-3 h-3 rounded-full ${color}`}></span>
        <span className="text-xs text-gray-600">{label}</span>
    </div>
);

interface ClientsChartProps {
    onDownloadPdf: () => void;
    isDownloading: boolean;
}

const ClientsChart: React.FC<ClientsChartProps> = ({ onDownloadPdf, isDownloading }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 lg:col-span-1">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-sm text-gray-700">CLIENTS</h3>
                <button 
                    onClick={onDownloadPdf} 
                    disabled={isDownloading}
                    className="no-print flex items-center space-x-2 text-xs text-red-500 border border-red-200 bg-red-50 rounded px-2 py-1 hover:bg-red-100 disabled:opacity-50 disabled:cursor-wait"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    <span>{isDownloading ? 'Downloading...' : 'Download Report'}</span>
                </button>
            </div>
            
            <div className="relative w-full h-56 my-4">
                <Bubble value={3824} size="w-36 h-36" bgColor="bg-orange-600/90" position="top-1/2 left-1/4 -translate-y-2/3" textSize="text-2xl" />
                <Bubble value={541} size="w-48 h-48" bgColor="bg-red-500/90" position="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" textSize="text-4xl" />
                <Bubble value={60} size="w-24 h-24" bgColor="bg-orange-400/90" position="top-4 left-1/2" textSize="text-xl" />
                <Bubble value={2} size="w-16 h-16" bgColor="bg-green-500/90" position="bottom-0 right-1/4" textSize="text-lg" />
            </div>

            <div className="flex justify-center items-center space-x-4 mt-4">
                <LegendItem color="bg-orange-400" label="Online" />
                <LegendItem color="bg-green-500" label="New" />
                <LegendItem color="bg-red-500" label="Active" />
                <LegendItem color="bg-orange-600" label="InActive" />
            </div>
        </div>
    );
};

export default ClientsChart;
