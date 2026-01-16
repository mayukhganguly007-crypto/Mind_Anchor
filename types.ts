
export interface PerspectiveAnalysis {
  originalThought: string;
  alternativePerspectives: {
    label: string;
    description: string;
    likelihood: string;
  }[];
  cognitiveGrounding: string;
}

export interface MemoryScore {
  date: string;
  level: number;
  accuracy: number;
}

export type AppView = 'dashboard' | 'memory' | 'perspective' | 'history';
