import React from 'react';
import { BotIcon } from './IconComponents';
import { InquiryType } from '../types';

interface FooterProps {
  onInquire: (type: InquiryType) => void;
}

const Footer: React.FC<FooterProps> = ({ onInquire }) => {
  const linkClasses = "text-slate-400 hover:text-teal-400 cursor-pointer";

  return (
    <footer id="footer" className="bg-slate-900 border-t border-slate-800 mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <BotIcon className="h-8 w-8 text-teal-400" />
              <span className="ml-3 text-2xl font-bold text-white">EquiViral AI Concepts</span>
            </div>
            <p className="text-slate-400">Tailored AI solutions for business growth.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a onClick={() => document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' })} className={linkClasses}>Agent Marketplace</a></li>
              <li><a onClick={() => onInquire(InquiryType.CUSTOM)} className={linkClasses}>Custom Solutions</a></li>
              <li><a onClick={() => onInquire(InquiryType.AUDIT)} className={linkClasses}>Business Audits</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className={linkClasses}>About Us</a></li>
              <li><a href="#" className={linkClasses}>Careers</a></li>
              <li><a onClick={() => onInquire(InquiryType.CUSTOM)} className={linkClasses}>Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className={linkClasses}>Terms of Service</a></li>
              <li><a href="#" className={linkClasses}>Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} EquiViral AI Concepts. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;