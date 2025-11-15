import React from 'react';
import { BotIcon } from './IconComponents';
import { InquiryType } from '../types';

interface HeaderProps {
  onInquire: (type: InquiryType) => void;
}


const Header: React.FC<HeaderProps> = ({ onInquire }) => {
  const navLinkClasses = "cursor-pointer text-slate-300 hover:text-white transition-colors duration-200 relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-full after:h-[2px] after:bg-teal-400 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100";
  
  return (
    <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm shadow-md shadow-teal-500/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center cursor-pointer">
            <BotIcon className="h-8 w-8 text-teal-400" />
            <span className="ml-3 text-2xl font-bold text-white">EquiViral AI</span>
          </a>
          <div className="hidden md:flex items-center space-x-8">
            <a onClick={() => document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' })} className={navLinkClasses}>Marketplace</a>
            <a onClick={() => onInquire(InquiryType.CUSTOM)} className={navLinkClasses}>Custom Solutions</a>
            <a onClick={() => onInquire(InquiryType.AUDIT)} className={navLinkClasses}>Audits</a>
            <a onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })} className={navLinkClasses}>About</a>
          </div>
          <button 
            onClick={() => onInquire(InquiryType.CUSTOM)}
            className="hidden md:block bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded-lg transition-transform transform hover:scale-105">
            Contact Us
          </button>
          <button className="md:hidden text-gray-300 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;