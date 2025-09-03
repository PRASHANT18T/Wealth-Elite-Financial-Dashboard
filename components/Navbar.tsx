
import React, { useState } from 'react';

const NavItem: React.FC<{ children: React.ReactNode; hasDropdown?: boolean }> = ({ children, hasDropdown }) => (
    <a href="#" className="text-white uppercase text-xs font-bold px-3 py-2 hover:bg-red-700 rounded-md flex items-center">
        {children}
        {hasDropdown && <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>}
    </a>
);

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuItems = ["HOME", "CRM", "UTILITIES", "INSURANCE", "ASSETS", "MUTUAL", "RESEARCH", "TRANSACT ONLINE", "GOAL GPS", "FINANCIAL PLANNING", "WEALTH REPORT", "OTHER"];

    return (
        <nav className="bg-brand-red">
            <div className="max-w-screen-2xl mx-auto px-4">
                <div className="flex items-center justify-between h-10">
                    <div className="hidden md:flex items-center space-x-1">
                        {menuItems.map(item => (
                             <NavItem key={item} hasDropdown={["INSURANCE", "ASSETS", "OTHER"].includes(item)}>{item}</NavItem>
                        ))}
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3">
                     {menuItems.map(item => (
                         <a key={item} href="#" className="text-white uppercase text-xs font-bold block px-3 py-2 rounded-md hover:bg-red-700">{item}</a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
