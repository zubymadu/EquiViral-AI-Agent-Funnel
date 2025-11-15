import React from 'react';
import { InquiryType } from '../types';
import { BotIcon, ChartBarSquareIcon, WrenchScrewdriverIcon } from './IconComponents';

interface ServicesSectionProps {
    onInquire: (type: InquiryType) => void;
}

const ServiceCard: React.FC<{icon: React.ReactNode, title: string, description: string, buttonText: string, onAction: () => void}> = ({icon, title, description, buttonText, onAction}) => (
    <div className="bg-slate-800/50 rounded-lg p-8 text-center flex flex-col items-center border border-slate-700 hover:border-teal-500/50 transition-colors duration-300 transform hover:scale-[1.02]">
        <div className="bg-slate-700 p-4 rounded-full mb-4">
            {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-slate-400 mb-6 flex-grow">{description}</p>
        <button onClick={onAction} className="mt-auto bg-slate-700 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
            {buttonText}
        </button>
    </div>
);


const ServicesSection: React.FC<ServicesSectionProps> = ({ onInquire }) => {
    return (
        <section className="my-16 md:my-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white">Our Services</h2>
                <p className="max-w-2xl mx-auto mt-4 text-lg text-slate-400">
                    From ready-to-deploy agents to fully customized AI ecosystems.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <ServiceCard 
                    icon={<BotIcon className="w-8 h-8 text-teal-400" />}
                    title="AI Agent Marketplace"
                    description="Browse our curated selection of pre-built AI agents designed to tackle specific business challenges and boost efficiency instantly."
                    buttonText="Explore Agents"
                    onAction={() => document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' })}
               />
               <ServiceCard 
                    icon={<WrenchScrewdriverIcon className="w-8 h-8 text-teal-400" />}
                    title="Custom AI Solutions"
                    description="Have a unique challenge? Our team can design, build, and deploy a bespoke AI agent tailored precisely to your workflow and requirements."
                    buttonText="Request a Solution"
                    onAction={() => onInquire(InquiryType.CUSTOM)}
               />
               <ServiceCard 
                    icon={<ChartBarSquareIcon className="w-8 h-8 text-teal-400" />}
                    title="Business Process Audits"
                    description="Let our experts analyze your current operations to identify key areas for AI automation, complete with a strategic implementation roadmap."
                    buttonText="Request an Audit"
                    onAction={() => onInquire(InquiryType.AUDIT)}
               />
            </div>
        </section>
    );
};

export default ServicesSection;