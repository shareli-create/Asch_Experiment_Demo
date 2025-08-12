
export type GameState = 'start' | 'experiment' | 'results';
export type Language = 'en' | 'he';

export interface LineOption {
  id: 'A' | 'B' | 'C';
  length: number; 
  isCorrect: boolean;
}

export interface Trial {
  id: number;
  type: 'neutral' | 'critical';
  referenceLength: number;
  options: LineOption[];
  // The incorrect answer the AI will unanimously choose on critical trials
  aiWrongChoice: 'A' | 'B' | 'C' | null;
}

export type PeerStatus = 'waiting' | 'thinking' | 'answered';

export interface Peer {
  id: number;
  name: string;
  answer: 'A' | 'B' | 'C' | null;
  status: PeerStatus;
}

export interface Results {
  totalCritical: number;
  conformedCount: number;
  correctCount: number;
  totalTrials: number;
}