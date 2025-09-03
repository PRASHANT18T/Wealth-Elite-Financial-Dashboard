
import React, { useState, useRef, useCallback } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import TransactionInfo from './components/TransactionInfo';
import ClientsChart from './components/ClientsChart';
import SipBusinessChart from './components/SipBusinessChart';
import MonthlyMisChart from './components/MonthlyMisChart';
import type { TimeFilter } from './types';

// Declare global variables from CDNs
declare const jspdf: any;
declare const html2canvas: any;

const App: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<TimeFilter>('7 Days');
    const dashboardRef = useRef<HTMLDivElement>(null);
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownloadPdf = useCallback(() => {
        const input = dashboardRef.current;
        if (input) {
            setIsDownloading(true);
            
            // Temporarily hide buttons for a cleaner PDF
            const elementsToHide = input.querySelectorAll('.no-print');
            elementsToHide.forEach((el: any) => el.style.visibility = 'hidden');

            html2canvas(input, { 
                scale: 2,
                useCORS: true,
                backgroundColor: '#f3f4f6'
            }).then((canvas) => {
                const imgData = canvas.toDataURL('image/png');
                const { jsPDF } = jspdf;
                const pdf = new jsPDF('l', 'mm', 'a4'); // landscape
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                pdf.save("financial-dashboard-report.pdf");

                // Restore visibility
                elementsToHide.forEach((el: any) => el.style.visibility = 'visible');
                setIsDownloading(false);
            }).catch(err => {
                 // Restore visibility even if there's an error
                elementsToHide.forEach((el: any) => el.style.visibility = 'visible');
                setIsDownloading(false);
                console.error("Failed to generate PDF:", err);
            });
        }
    }, []);


    return (
        <div className="bg-gray-100 min-h-screen font-sans">
            <Header />
            <Navbar />
            <main ref={dashboardRef} className="p-4 lg:p-6 space-y-4 lg:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                    <StatCard title="Current AUM" value="12.19 Cr" change="+0.77% MoM" isPositive={true} />
                    <StatCard title="Current SIP" value="1.39 Lakh" change="+0% MoM" isPositive={true} />
                </div>

                <TransactionInfo activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
                    <ClientsChart onDownloadPdf={handleDownloadPdf} isDownloading={isDownloading} />
                    <SipBusinessChart />
                    <MonthlyMisChart />
                </div>
            </main>
        </div>
    );
};

export default App;
