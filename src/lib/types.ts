export type GameType = 'math' | 'logic';

export interface MathProblem {
  type: 'math';
  question: string;
  answer: number;
  options: number[];
  problemType: 'addition' | 'subtraction' | 'multiplication' | 'division';
}

export interface LogicProblem {
  type: 'logic';
  question: string;
  answer: number;
  options: number[];
  problemType: 'arithmetic_sequence' | 'geometric_sequence';
}

export type Problem = MathProblem | LogicProblem;

export interface PerformanceRecord {
  date: string;
  score: number;
  correct: number;
  total: number;
  level: number;
}

export interface PerformanceData {
  math: PerformanceRecord[];
  logic: PerformanceRecord[];
}

export interface GameResult {
  type: GameType;
  score: number;
  correct: number;
  total: number;
  level: number;
}
