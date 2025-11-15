import React, { useEffect } from 'react';
import { Agent } from '../types';
import { CloseIcon, StarIcon } from './IconComponents';

interface AgentModalProps {
  agent: Agent | null;
  onClose: () => void;
  onInquire: (agentName: string) => void;
}

const AgentModal: React.FC<AgentModalProps> = ({ agent, onClose, onInquire }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);
  
  if (!agent) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4 transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative transform transition-transform duration-300 scale-95 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
        
        <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-2">
                <img src={agent.imageUrl.replace('/500/300', '/800/600')} alt={agent.name} className="w-full h-full object-cover rounded-l-lg" />
            </div>
            
            <div className="p-8 flex flex-col">
                <span className="inline-block bg-teal-600/20 text-teal-300 text-xs font-semibold px-2 py-1 rounded-full mb-2 self-start">
                    {agent.category}
                </span>
                <h2 className="text-3xl font-extrabold text-white mb-2">{agent.name}</h2>
                <p className="text-md text-slate-400 mb-4">by {agent.author}</p>
                
                <div className="flex items-center mb-6">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <StarIcon key={i} className={`w-5 h-5 ${i < Math.round(agent.rating) ? 'text-yellow-400' : 'text-slate-600'}`} />
                        ))}
                    </div>
                    <span className="text-slate-300 font-bold ml-2">{agent.rating.toFixed(1)}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
                <p className="text-slate-300 mb-6 flex-grow">{agent.longDescription}</p>
                
                <div className="mt-auto pt-6 border-t border-slate-700 flex justify-between items-center">
                    <span className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">${agent.price}</span>
                    <button
                        onClick={() => onInquire(agent.name)}
                        className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105">
                        Inquire Now
                    </button>
                </div>
            </div>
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

export default AgentModal;