import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AgentCard from './components/AgentCard';
import AgentModal from './components/AgentModal';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import { Agent, AgentCategory, InquiryType } from './types';
import { generateAgentsData } from './services/geminiService';
import ServicesSection from './components/ServicesSection';
import InquiryModal from './components/InquiryModal';

const App: React.FC = () => {
  const [allAgents, setAllAgents] = useState<Agent[]>([]);
  const [filteredAgents, setFilteredAgents] = useState<Agent[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AgentCategory | 'All'>('All');

  // State for inquiry modal
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formSubject, setFormSubject] = useState('');
  const [formType, setFormType] = useState<InquiryType>(InquiryType.CUSTOM);

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const agents = await generateAgentsData(12);
        if (agents.length === 0) {
            setError("Could not fetch agents. Displaying fallback data.");
        }
        setAllAgents(agents);
        setFilteredAgents(agents);
      } catch (e) {
        setError('An error occurred while fetching agents.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAgents();
  }, []);

  const filterAgents = useCallback(() => {
    let agents = [...allAgents];
    
    if (searchTerm) {
      agents = agents.filter(agent =>
        agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agent.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory !== 'All') {
      agents = agents.filter(agent => agent.category === selectedCategory);
    }
    
    setFilteredAgents(agents);
  }, [allAgents, searchTerm, selectedCategory]);

  useEffect(() => {
    filterAgents();
  }, [searchTerm, selectedCategory, filterAgents]);

  const handleSelectAgent = (agent: Agent) => {
    setSelectedAgent(agent);
  };

  const handleCloseModal = () => {
    setSelectedAgent(null);
  };

  // Inquiry form handlers
  const handleOpenForm = (type: InquiryType, subject: string = '') => {
    setFormType(type);
    setFormSubject(subject);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
  };
  
  const handleInquireFromAgent = (agentName: string) => {
      setSelectedAgent(null); // Close agent modal
      // Use timeout to allow modal to close before opening new one
      setTimeout(() => {
          handleOpenForm(InquiryType.AGENT, agentName);
      }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 main-bg">
      <Header onInquire={handleOpenForm} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12 pt-8">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
            Tailored AI Solutions by <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">EquiViral AI</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-300">
            We build and deploy intelligent automations to streamline your workflows. Explore our agent marketplace or request a custom solution or business audit.
          </p>
        </div>
        
        <ServicesSection onInquire={handleOpenForm} />

        <div id="marketplace" className="pt-12">
            <div className="text-center mb-12">
                 <h2 className="text-3xl md:text-4xl font-extrabold text-white">Agent Marketplace</h2>
            </div>
            <div className="sticky top-16 z-40 bg-slate-900/80 backdrop-blur-sm py-6 mb-8 rounded-lg">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
                </div>
                <div className="mt-6">
                    <CategoryFilter selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
                </div>
            </div>
    
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-slate-800 rounded-lg shadow-lg h-96 animate-pulse"></div>
                ))}
              </div>
            ) : error ? (
                <div className="text-center py-10">
                    <p className="text-red-400 bg-red-900/20 p-4 rounded-lg">{error}</p>
                </div>
            ) : filteredAgents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredAgents.map((agent) => (
                  <AgentCard key={agent.id} agent={agent} onSelect={handleSelectAgent} />
                ))}
              </div>
            ) : (
                <div className="text-center py-10">
                    <p className="text-xl text-slate-400">No agents found matching your criteria.</p>
                </div>
            )}
        </div>
      </main>
      <Footer onInquire={handleOpenForm}/>
      <AgentModal agent={selectedAgent} onClose={handleCloseModal} onInquire={handleInquireFromAgent} />
      <InquiryModal isOpen={isFormOpen} onClose={handleCloseForm} inquiryType={formType} subject={formSubject} />
    </div>
  );
};

export default App;