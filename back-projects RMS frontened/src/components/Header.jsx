import React from 'react';
import { Sun, Moon } from 'lucide-react';

const Header = ({ isDarkMode, setIsDarkMode }) => {
    return (
        <header className="bg-gradient-to-r from-blue-700 to-blue-900 dark:from-gray-900 dark:to-gray-950 text-white p-4 shadow-xl transition-colors duration-300">
            <div className="container mx-auto flex justify-between items-center">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center text-2xl font-bold text-blue-700 dark:text-blue-400">DU</div>
                        <div>
                            <h1 className="text-3xl font-bold leading-tight">Darshan University</h1>
                            <p className="text-blue-100 dark:text-blue-200 text-sm font-semibold">Resource Management System (DURMS)</p>
                        </div>
                    </div>
                    <p className="text-blue-100 dark:text-gray-400 text-xs mt-2 ml-16">Efficient management of academic resources and facilities</p>
                </div>
                <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="bg-white dark:bg-gray-700 text-blue-600 dark:text-yellow-400 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center gap-2"
                    title="Toggle Dark Mode"
                >
                    {isDarkMode ? <><Sun className="w-4 h-4" /> Light</> : <><Moon className="w-4 h-4" /> Dark</>}
                </button>
            </div>
        </header>
    );
};

export default Header;
