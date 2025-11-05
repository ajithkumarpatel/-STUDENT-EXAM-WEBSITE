import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import ExamPage from './components/ExamPage';
import ResultPage from './components/ResultPage';
import { Exam, Question, Result, Student, Answers } from './types';

type AppState = 'login' | 'exam' | 'result';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('login');
  const [student, setStudent] = useState<Student | null>(null);
  const [exam, setExam] = useState<Exam | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Answers>(new Map());
  const [result, setResult] = useState<Result | null>(null);

  const handleStartExam = (
    studentDetails: Student,
    examDetails: Exam,
    questionList: Question[]
  ) => {
    setStudent(studentDetails);
    setExam(examDetails);
    setQuestions(questionList);
    setAnswers(new Map()); // Reset answers for new exam
    setAppState('exam');
  };

  const handleFinishExam = (resultDetails: Result, finalAnswers: Answers) => {
    setResult(resultDetails);
    setAnswers(finalAnswers);
    setAppState('result');
  };

  const renderPage = () => {
    switch (appState) {
      case 'login':
        return <LoginPage onStartExam={handleStartExam} />;
      case 'exam':
        if (student && exam && questions.length > 0) {
          return (
            <ExamPage
              student={student}
              exam={exam}
              questions={questions}
              onFinishExam={handleFinishExam}
            />
          );
        }
        // Fallback to login if state is inconsistent
        setAppState('login');
        return <LoginPage onStartExam={handleStartExam} />;
      case 'result':
        if (result && student && questions && answers) {
          return (
            <ResultPage
              result={result}
              student={student}
              questions={questions}
              answers={answers}
            />
          );
        }
         // Fallback to login if state is inconsistent
        setAppState('login');
        return <LoginPage onStartExam={handleStartExam} />;
      default:
        return <LoginPage onStartExam={handleStartExam} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      {renderPage()}
    </div>
  );
};

export default App;