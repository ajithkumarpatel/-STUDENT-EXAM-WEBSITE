
import React, { useState } from 'react';
import { validateExam, getQuestions } from '../services/firebase';
import { Exam, Question, Student } from '../types';
import Button from './Button';
import Input from './Input';
import Spinner from './Spinner';

interface LoginPageProps {
  onStartExam: (
    studentDetails: Student,
    examDetails: Exam,
    questionList: Question[]
  ) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onStartExam }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [examCode, setExamCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !examCode) {
      setError('All fields are required.');
      return;
    }
    setError('');
    setLoading(true);

    const examDetails = await validateExam(examCode.trim());
    
    if (examDetails) {
      const questions = await getQuestions(examDetails.id);
      if (questions.length > 0) {
        onStartExam({ name, email }, examDetails, questions);
      } else {
        setError('This exam has no questions. Please contact the administrator.');
      }
    } else {
      setError('Invalid Exam Code.');
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Student Exam Portal</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          id="name"
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Your Name"
        />
        <Input
          id="email"
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Your Email"
        />
        <Input
          id="examCode"
          type="text"
          placeholder="Exam Code (e.g., EXAM001)"
          value={examCode}
          onChange={(e) => setExamCode(e.target.value)}
          aria-label="Exam Code"
        />
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? <Spinner /> : 'Start Exam'}
        </Button>
      </form>
    </div>
  );
};

export default LoginPage;
