
// FIX: Changed firebase import to be a modular, type-only import for Firebase v9+.
import { type Timestamp } from 'firebase/firestore';

export interface Student {
  name: string;
  email: string;
}

export interface Exam {
  id: string;
  title: string;
  duration: number; // duration in minutes
  maxMarks: number;
}

export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  marks: number;
}

export interface Result {
  name: string;
  email: string;
  seatNumber: string;
  score: number;
  total: number;
  submittedAt: Timestamp;
  percentage: number;
}

export type Answers = Map<string, string>;
