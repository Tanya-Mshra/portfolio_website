import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className="fixed w-full z-20 top-0 left-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
       {/* Replace the old TM. span with this */}
<div className="flex items-center gap-2">
  {/* Modern Circuit/Chip Icon */}
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className="h-8 w-8 text-blue-600 dark:text-blue-400" 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor"
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      strokeWidth={2} 
      d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" 
    />
  </svg>
  
  {/* Your Name/Brand */}
  <span className="text-xl font-black tracking-tighter text-gray-900 dark:text-white uppercase">
    Tanya<span className="text-blue-600 dark:text-blue-500">.</span>Mishra
  </span>
</div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:ring-2 ring-blue-400 transition-all"
          >
            {isDarkMode ? '🌙' : '☀️'}
          </button>
          
          <ul className="hidden md:flex space-x-8 font-medium text-gray-900 dark:text-white">
            <li>
  <a href="#home" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">
    Home
  </a>
</li>
            <li>
  <a href="#about" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">
    About
  </a>
</li>
            <li>
  <a href="#projects" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">
    Projects
  </a>
</li>
            <li>
  <a href="#contact" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium">
    Contact
  </a>
</li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;