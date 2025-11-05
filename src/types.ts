// FIX: Changed firebase import to use v8 namespace for compatibility.
import type firebase from 'firebase';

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
  id:string;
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
  submittedAt: firebase.firestore.Timestamp;
  percentage: number;
}

export type Answers = Map<string, string>;