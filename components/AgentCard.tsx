import React from 'react';
import { Agent } from '../types';
import { StarIcon } from './IconComponents';

interface AgentCardProps {
  agent: Agent;
  onSelect: (agent: Agent) => void;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(agent)}
      className="bg-slate-800 rounded-lg overflow-hidden shadow-lg hover:shadow-teal-500/30 border border-transparent hover:border-teal-500/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group flex flex-col"
    >
      <img className="w-full h-48 object-cover" src={agent.imageUrl} alt={agent.name} />
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start">
            <span className="inline-block bg-teal-600/20 text-teal-300 text-xs font-semibold px-2 py-1 rounded-full mb-2">
            {agent.category}
            </span>
             <div className="flex items-center">
                <StarIcon className="w-5 h-5 text-yellow-400" />
                <span className="text-slate-300 font-bold ml-1">{agent.rating.toFixed(1)}</span>
            </div>
        </div>
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-teal-400 transition-colors">{agent.name}</h3>
        <p className="text-sm text-slate-400 mb-4">by {agent.author}</p>
        <p className="text-slate-300 text-sm h-10 overflow-hidden flex-grow">{agent.description}</p>
      </div>
      <div className="px-6 pt-4 pb-6 flex justify-between items-center bg-slate-800/50 mt-auto">
        <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">${agent.price}</span>
        <button className="bg-slate-700 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default AgentCard;