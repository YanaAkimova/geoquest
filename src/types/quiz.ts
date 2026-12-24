export type QuestionDomain =
  | 'Europe'
  | 'Asia'
  | 'Americas'
  | 'Lucky Symbols'
  | 'Food Facts';

export type QuestionType = 'multiple-choice' | 'true-false';

export interface QuizQuestion {
  id: number;
  type: QuestionType;
  category: string;
  domain: QuestionDomain;
  location: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  funFactTag: string;
  photoUrl?: string;
  photoAlt?: string;
  photoCredit?: string;
}

export interface AnswerRecord {
  questionId: number;
  selectedIndex: number;
  isCorrect: boolean;
}

export type QuizMode = 'explorer' | 'navigator';
