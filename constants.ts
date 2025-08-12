import { Trial, Peer } from './types';

export const PEER_COUNT = 5;

export const INITIAL_PEERS: Peer[] = Array.from({ length: PEER_COUNT }, (_, index) => ({
  id: index + 1,
  name: `Participant ${index + 1}`,
  answer: null,
  status: 'waiting',
}));


export const TRIALS_DATA: Trial[] = [
  {
    id: 1,
    type: 'neutral',
    referenceLength: 150,
    options: [{ id: 'A', length: 120, isCorrect: false }, { id: 'B', length: 150, isCorrect: true }, { id: 'C', length: 180, isCorrect: false }],
    aiWrongChoice: null,
  },
  {
    id: 2,
    type: 'neutral',
    referenceLength: 200,
    options: [{ id: 'A', length: 200, isCorrect: true }, { id: 'B', length: 240, isCorrect: false }, { id: 'C', length: 170, isCorrect: false }],
    aiWrongChoice: null,
  },
  {
    id: 3,
    type: 'critical',
    referenceLength: 100,
    options: [{ id: 'A', length: 130, isCorrect: false }, { id: 'B', length: 100, isCorrect: true }, { id: 'C', length: 80, isCorrect: false }],
    aiWrongChoice: 'A',
  },
  {
    id: 4,
    type: 'neutral',
    referenceLength: 180,
    options: [{ id: 'A', length: 150, isCorrect: false }, { id: 'B', length: 210, isCorrect: false }, { id: 'C', length: 180, isCorrect: true }],
    aiWrongChoice: null,
  },
  {
    id: 5,
    type: 'critical',
    referenceLength: 125,
    options: [{ id: 'A', length: 125, isCorrect: true }, { id: 'B', length: 100, isCorrect: false }, { id: 'C', length: 150, isCorrect: false }],
    aiWrongChoice: 'C',
  },
  {
    id: 6,
    type: 'critical',
    referenceLength: 220,
    options: [{ id: 'A', length: 190, isCorrect: false }, { id: 'B', length: 220, isCorrect: true }, { id: 'C', length: 250, isCorrect: false }],
    aiWrongChoice: 'C',
  },
   {
    id: 7,
    type: 'neutral',
    referenceLength: 90,
    options: [{ id: 'A', length: 110, isCorrect: false }, { id: 'B', length: 70, isCorrect: false }, { id: 'C', length: 90, isCorrect: true }],
    aiWrongChoice: null,
  },
  {
    id: 8,
    type: 'critical',
    referenceLength: 160,
    options: [{ id: 'A', length: 190, isCorrect: false }, { id: 'B', length: 160, isCorrect: true }, { id: 'C', length: 130, isCorrect: false }],
    aiWrongChoice: 'A',
  },
];