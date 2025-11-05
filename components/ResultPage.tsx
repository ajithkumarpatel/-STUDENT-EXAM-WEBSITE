import React, { useState } from 'react';
import { Result, Student, Question, Answers } from '../types';

interface ResultPageProps {
  result: Result;
  student: Student;
  questions: Question[];
  answers: Answers;
}

const ResultPage: React.FC<ResultPageProps> = ({ result, student, questions, answers }) => {
  const [showReview, setShowReview] = useState(false);
  const percentage = result.percentage.toFixed(2);

  const getOptionStyle = (option: string, question: Question) => {
    const studentAnswer = answers.get(question.id);
    const isCorrect = option === question.correctAnswer;
    const isSelected = option === studentAnswer;

    if (isCorrect) {
      return 'bg-green-100 border-green-500 ring-2 ring-green-500'; // Correct answer
    }
    if (isSelected && !isCorrect) {
      return 'bg-red-100 border-red-500 ring-2 ring-red-500'; // Incorrectly selected answer
    }
    return 'bg-gray-50 border-gray-200'; // Default
  };

  return (
    <div className="w-full max-w-3xl space-y-6">
      <div className="text-center bg-white p-8 rounded-xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-green-600 mb-4">Exam Completed ✅</h1>
        <p className="text-lg text-gray-700 mb-6">Congratulations, {student.name}!</p>
        
        <div className="space-y-4 text-left p-6 bg-gray-50 rounded-lg border">
            <p className="text-gray-800"><span className="font-semibold">Seat Number:</span> {result.seatNumber}</p>
            <p className="text-gray-800"><span className="font-semibold">Email:</span> {student.email}</p>
        </div>

        <div className="mt-8">
          <p className="text-xl text-gray-800 font-semibold">Your Score</p>
          <p className="text-5xl font-bold text-blue-600 my-2">
            {result.score} <span className="text-3xl text-gray-500">/ {result.total}</span>
          </p>
          <p className="text-2xl text-gray-600 font-medium">({percentage}%)</p>
        </div>
        
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
                onClick={() => window.location.reload()}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
                Take Another Exam
            </button>
            <button 
                onClick={() => setShowReview(!showReview)}
                className="w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
                {showReview ? 'Hide Answers' : 'Review Answers'}
            </button>
        </div>
      </div>

      {showReview && (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200 space-y-8">
            <h2 className="text-2xl font-bold text-center text-gray-800">Answer Key</h2>
            {questions.map((question, index) => (
                <div key={question.id} className="border-t pt-6">
                    <h3 className="text-xl font-semibold text-gray-800">{index + 1}. {question.questionText}</h3>
                    <div className="mt-4 space-y-3">
                        {question.options.map((option, optIndex) => {
                            const isCorrect = option === question.correctAnswer;
                            const isSelected = option === answers.get(question.id);

                            return (
                                <div key={optIndex} className={`flex items-center justify-between p-3 border rounded-lg ${getOptionStyle(option, question)}`}>
                                    <span className="text-gray-700">{option}</span>
                                    <div className="flex items-center gap-4">
                                        {isSelected && (
                                            <span className="text-sm font-semibold text-gray-600">(Your Answer)</span>
                                        )}
                                        {isCorrect && (
                                            <span className="text-sm font-bold text-green-700 flex items-center gap-1.5">
                                                ✅
                                                <span>Correct Answer</span>
                                            </span>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default ResultPage;