
import React from 'react';

const Icon: React.FC<{ path: string }> = ({ path }) => (
    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={path}></path>
    </svg>
);

const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-md px-4 py-2 flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <div className="flex items-center">
                   <span className="text-xl font-bold text-blue-900 bg-blue-100 p-2 rounded">W</span>
                   <h1 className="text-xl font-bold text-blue-900 ml-2">Wealth Elite</h1>
                </div>
                <div className="relative hidden md:block">
                    <input type="text" placeholder="ex: Live portfolio" className="pl-10 pr-4 py-1.5 border rounded-md text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Icon path="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </div>
                </div>
            </div>

            <div className="flex items-center space-x-4">
                <div className="hidden lg:flex items-center space-x-4">
                    <button className="hover:bg-gray-100 p-2 rounded-full"><Icon path="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></button>
                    <button className="hover:bg-gray-100 p-2 rounded-full"><Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></button>
                    <button className="hover:bg-gray-100 p-2 rounded-full"><Icon path="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /></button>
                    <button className="hover:bg-gray-100 p-2 rounded-full"><Icon path="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></button>
                    <button className="hover:bg-gray-100 p-2 rounded-full"><Icon path="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></button>
                </div>
                 <button className="flex items-center space-x-2 text-gray-600 hover:text-brand-red">
                    <Icon path="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    <span className="text-sm font-semibold">LOGOUT</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
