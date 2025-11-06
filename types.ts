
export interface SocialMediaPost {
  platform: 'LinkedIn' | 'Instagram' | 'X' | 'Other';
  postIdea: string;
}

export interface EmailOutreach {
  subject: string;
  body: string;
}

export interface GeneratedStrategy {
  socialMediaStrategy: SocialMediaPost[];
  emailOutreach: EmailOutreach[];
  portfolioTips: string[];
}

export interface Campaign {
  id: number;
  name: string;
  targetAudience: string;
  status: 'Planning' | 'Active' | 'Completed' | 'Paused';
  startDate: string;
}

export interface Inquiry {
  id: number;
  clientName: string;
  email: string;
  service: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Closed';
  receivedDate: string;
}
