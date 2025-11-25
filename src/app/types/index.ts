export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface EcoScore {
  score: number;
  recommendations: string[];
  details: {
    energyEfficiency: number;
    resourceOptimization: number;
    bestPractices: number;
  };
}

export interface ChatContext {
  conversation: Message[];
  ecoScore?: EcoScore;
  currentTopic?: string;
}
