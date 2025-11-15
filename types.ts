export enum AgentCategory {
  SALES = 'Sales',
  MARKETING = 'Marketing',
  HR = 'Human Resources',
  FINANCE = 'Finance',
  OPERATIONS = 'Operations',
  CUSTOMER_SUPPORT = 'Customer Support',
}

export interface Agent {
  id: string;
  name: string;
  author: string;
  description: string;
  longDescription: string;
  category: AgentCategory;
  price: number;
  rating: number;
  imageUrl: string;
}

export enum InquiryType {
  AGENT = 'AI Agent Inquiry',
  CUSTOM = 'Custom Solution Request',
  AUDIT = 'Business Audit Request',
}