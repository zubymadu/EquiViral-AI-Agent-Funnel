
import { GoogleGenAI, Type } from '@google/genai';
import { Agent, AgentCategory } from '../types';

const categories = Object.values(AgentCategory);

export const generateAgentsData = async (count: number): Promise<Agent[]> => {
  if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
    return [];
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a list of ${count} fictional AI automation agents for a business marketplace. The categories must be from this list: ${categories.join(', ')}. Each agent must have a unique id. Price should be between 99 and 2999. Rating should be a number between 3.5 and 5.0 with one decimal point.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              author: { type: Type.STRING },
              description: { type: Type.STRING, description: 'A short, one-sentence description.' },
              longDescription: { type: Type.STRING, description: 'A longer, more detailed paragraph about the agent.' },
              category: { type: Type.STRING, enum: categories },
              price: { type: Type.NUMBER },
              rating: { type: Type.NUMBER },
            },
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const generatedAgents: Omit<Agent, 'imageUrl'>[] = JSON.parse(jsonText);

    // Add a placeholder image URL to each agent
    return generatedAgents.map((agent, index) => ({
      ...agent,
      imageUrl: `https://picsum.photos/seed/${agent.id}/500/300`,
    }));
  } catch (error) {
    console.error('Error generating agent data with Gemini:', error);
    // Fallback to mock data if API fails
    return getFallbackData();
  }
};


const getFallbackData = (): Agent[] => {
    return [
        {
          id: "sales-lead-gen-001",
          name: "SalesGPT Lead Qualifier",
          author: "LeadBoost Inc.",
          description: "Automatically qualifies inbound leads from your website and CRM.",
          longDescription: "SalesGPT is a powerful AI agent that integrates with your existing CRM and website chat to instantly engage and qualify inbound leads. It asks targeted questions, scores leads based on your criteria, and schedules meetings for your sales team, ensuring they only talk to the most promising prospects.",
          category: AgentCategory.SALES,
          price: 499,
          rating: 4.8,
          imageUrl: "https://picsum.photos/seed/sales-lead-gen-001/500/300"
        },
        {
          id: "marketing-social-002",
          name: "SocialSynthi Content Creator",
          author: "ContentCo",
          description: "Generates engaging social media posts across all major platforms.",
          longDescription: "Say goodbye to writer's block. SocialSynthi analyzes your brand voice and trending topics to create compelling, platform-specific content for Twitter, LinkedIn, Instagram, and Facebook. Schedule posts, analyze engagement, and keep your social media presence active and effective.",
          category: AgentCategory.MARKETING,
          price: 299,
          rating: 4.6,
          imageUrl: "https://picsum.photos/seed/marketing-social-002/500/300"
        },
        {
          id: "hr-onboarding-003",
          name: "HR Onboard Pro",
          author: "PeopleFirst AI",
          description: "Streamlines the new hire onboarding process from offer to first day.",
          longDescription: "HR Onboard Pro automates the entire onboarding workflow. It sends offer letters, collects necessary documents, schedules orientation meetings, and answers common new hire questions 24/7. Reduce administrative burden and provide a seamless experience for your new employees.",
          category: AgentCategory.HR,
          price: 799,
          rating: 4.9,
          imageUrl: "https://picsum.photos/seed/hr-onboarding-003/500/300"
        }
    ];
};
