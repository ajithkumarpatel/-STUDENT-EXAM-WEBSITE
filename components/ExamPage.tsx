import React, { useState, useEffect, useCallback } from 'react';
import { Student, Exam, Question, Result, Answers } from '../types';
import { calculateAndSubmitExam } from '../services/firebase';
import QuestionCard from './QuestionCard';
import Timer from './Timer';
import Button from './Button';
import Spinner from './Spinner';

interface ExamPageProps {
  student: Student;
  exam: Exam;
  questions: Question[];
  onFinishExam: (result: Result, answers: Answers) => void;
}

const ExamPage: React.FC<ExamPageProps> = ({ student, exam, questions, onFinishExam }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(new Map());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setAnswers(prev => new Map(prev).set(questionId, answer));
  };
  
  const handleSubmit = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const finalResult = await calculateAndSubmitExam(exam.id, student, answers);

    if (finalResult) {
      onFinishExam(finalResult, answers);
    } else {
      alert('There was a critical error submitting your exam. Please check the console and contact the administrator.');
      setIsSubmitting(false);
    }
  }, [answers, exam, student, onFinishExam, isSubmitting]);

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  return (
    <div className="w-full max-w-3xl">
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">{exam.title}</h1>
        <Timer durationInMinutes={exam.duration} onExpire={handleSubmit} />
      </div>
      <QuestionCard
        question={questions[currentQuestionIndex]}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={questions.length}
        selectedAnswer={answers.get(questions[currentQuestionIndex].id)}
        onAnswerSelect={handleAnswerSelect}
      />
      <div className="mt-6 flex justify-between items-center">
        <Button onClick={handlePrevious} disabled={currentQuestionIndex === 0 || isSubmitting}>
          Previous
        </Button>
        {currentQuestionIndex === questions.length - 1 ? (
          <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
            {isSubmitting ? <Spinner/> : 'Submit Exam'}
          </Button>
        ) : (
          <Button onClick={handleNext} disabled={isSubmitting}>
            Next
          </Button>
        )}
      </div>
    </div>
  );
};

export default ExamPage;