export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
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

export interface ChatContextType {
  messages: Message[];
  sendMessage: (content: string) => void;
  ecoScore: EcoScore;
  updateEcoScore: (newScore: Partial<EcoScore>) => void;
  isLoading: boolean;
}
