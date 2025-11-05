
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer?: string;
  onAnswerSelect: (questionId: string, answer: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
}) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-600">
          Question {questionNumber} of {totalQuestions}
        </p>
        <h2 className="text-2xl font-semibold text-gray-800 mt-2">{question.questionText}</h2>
      </div>
      <div className="space-y-4">
        {question.options.map((option, index) => (
          <label
            key={index}
            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
              selectedAnswer === option
                ? 'bg-blue-100 border-blue-500 ring-2 ring-blue-500'
                : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <input
              type="radio"
              name={question.id}
              value={option}
              checked={selectedAnswer === option}
              onChange={() => onAnswerSelect(question.id, option)}
              className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
            />
            <span className="ml-4 text-lg text-gray-700">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
