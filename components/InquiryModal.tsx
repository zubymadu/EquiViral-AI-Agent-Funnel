import React, { useState, useEffect } from 'react';
import { InquiryType } from '../types';
import { CloseIcon } from './IconComponents';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  inquiryType: InquiryType;
  subject: string;
}

const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose, inquiryType, subject }) => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }
  }, [isOpen]);
  
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
        window.addEventListener('keydown', handleEsc);
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted", { inquiryType, subject, ...formData });
    setIsSubmitted(true);
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-lg relative transform transition-transform duration-300 scale-95 animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <CloseIcon className="w-6 h-6" />
        </button>
        
        <div className="p-8">
            {isSubmitted ? (
                <div className="text-center py-12">
                    <h2 className="text-2xl font-bold text-white mb-4">Thank You!</h2>
                    <p className="text-slate-300 mb-6">Your request has been sent. Our team will get back to you shortly.</p>
                    <button onClick={onClose} className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-6 rounded-lg">
                        Close
                    </button>
                </div>
            ) : (
                <>
                    <h2 className="text-2xl font-bold text-white mb-2">{inquiryType}</h2>
                    {subject && <p className="text-md text-teal-400 mb-6">Regarding: {subject}</p>}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-300">Full Name</label>
                            <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-teal-500 focus:border-teal-500" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email Address</label>
                            <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-teal-500 focus:border-teal-500" />
                        </div>
                        <div>
                            <label htmlFor="company" className="block text-sm font-medium text-slate-300">Company (Optional)</label>
                            <input type="text" name="company" id="company" value={formData.company} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-teal-500 focus:border-teal-500" />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-300">Message</label>
                            <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-teal-500 focus:border-teal-500" placeholder="Please describe your needs..."></textarea>
                        </div>
                        <div className="pt-2">
                            <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-lg transition-transform transform hover:scale-105">
                                Submit Request
                            </button>
                        </div>
                    </form>
                </>
            )}
        </div>
      </div>
      <style>{`
        @keyframes scale-in {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
            animation: scale-in 0.3s ease-out forwards;
        }
       `}</style>
    </div>
  );
};

export default InquiryModal;