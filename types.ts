export interface Option {
  id: string;
  text: string;
  emoji?: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface AnalysisResult {
  percentage: number;
  title: string;
  description: string;
  archetype: string; // e.g., "White Rabbit", "Fox", etc.
  color: string;
}

export type AppStep = 'welcome' | 'quiz' | 'analyzing' | 'result';
