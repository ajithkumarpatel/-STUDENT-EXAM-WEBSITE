// FIX: Using Firebase v8 compatible API to resolve import errors.
import firebase from 'firebase/app';
import 'firebase/firestore';
import { Exam, Question, Result, Student } from '../types';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCm1LK3KjBhiBxK_F07LsWnmq_XEFVFUN0",
  authDomain: "myapp-b5911.firebaseapp.com",
  projectId: "myapp-b5911",
  storageBucket: "myapp-b5911.appspot.com",
  messagingSenderId: "134317583346",
  appId: "1:134317583346:web:c603247bc456dabef9596b"
};

// Initialize Firebase (v8 style)
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

/**
 * Validates if an exam code exists in Firestore and returns exam details.
 * @param examCode The exam code entered by the student.
 * @returns The exam data if valid, otherwise null.
 */
export const validateExam = async (examCode: string): Promise<Exam | null> => {
  try {
    const examRef = db.collection('exams').doc(examCode);
    const examSnap = await examRef.get();

    if (examSnap.exists) {
      const data = examSnap.data();
      if (data) {
        return {
          id: examSnap.id,
          title: data.title,
          duration: data.duration,
          maxMarks: data.maxMarks || 0,
        };
      }
      return null;
    } else {
      console.log("No such document!");
      return null;
    }
  } catch (error) {
    console.error("Error validating exam code: ", error);
    return null;
  }
};

/**
 * Fetches all questions for a given exam from Firestore.
 * @param examId The ID of the exam.
 * @returns An array of question objects.
 */
export const getQuestions = async (examId: string): Promise<Question[]> => {
  try {
    const questionsRef = db.collection('exams').doc(examId).collection('questions');
    const questionsSnap = await questionsRef.get();

    return questionsSnap.docs.map((doc: firebase.firestore.QueryDocumentSnapshot<firebase.firestore.DocumentData>) => {
      const data = doc.data();
      
      const optionsForUi = [
        data.optionA,
        data.optionB,
        data.optionC,
        data.optionD
      ].filter((opt): opt is string => typeof opt === 'string' && opt.trim() !== '');

      const finalCorrectAnswerText = data.correctAnswer?.trim() || '';

      if (!finalCorrectAnswerText) {
        console.warn(`Warning: The 'correctAnswer' field for question ID: ${doc.id} is empty. This question cannot be marked correctly.`);
      }

      return {
        id: doc.id,
        questionText: data.questionText,
        options: optionsForUi.map(opt => opt.trim()),
        correctAnswer: finalCorrectAnswerText,
        marks: data.marks || 1,
      };
    });
  } catch (error) {
    console.error("Error fetching questions: ", error);
    return [];
  }
};

/**
 * Calculates the score, submits the student's exam result to Firestore with detailed debugging.
 * @param examId The ID of the exam.
 * @param student The student's details.
 * @param answers The map of selected answers.
 * @returns The final result object or null if submission fails.
 */
export const calculateAndSubmitExam = async (
  examId: string,
  student: Student,
  answers: Map<string, string>
): Promise<Result | null> => {
  try {
    const questionsRef = db.collection('exams').doc(examId).collection('questions');
    const questionsSnap = await questionsRef.get();

    if (questionsSnap.empty) {
      console.error(`❌ No questions found for exam ID: ${examId}. Submission failed.`);
      return null;
    }

    let score = 0;
    let totalMarks = 0;

    console.log("--- Starting Exam Evaluation ---");

    questionsSnap.docs.forEach((doc) => {
      const questionData = doc.data();
      const id = doc.id;

      const optionsByLetter: { [key: string]: string | undefined } = {
        'A': questionData.optionA?.trim(),
        'B': questionData.optionB?.trim(),
        'C': questionData.optionC?.trim(),
        'D': questionData.optionD?.trim(),
      };

      const findLetterForValue = (value: string | undefined): string | null => {
        if (!value) return null;
        const upperValue = value.toUpperCase();

        // Case 1: Value is 'A', 'B', etc.
        if (['A', 'B', 'C', 'D'].includes(upperValue)) {
            return upperValue;
        }

        // Case 2: Value is 'optionA', 'optionB', etc.
        const letterMatch = upperValue.match(/^OPTION([A-D])$/);
        if (letterMatch) {
            return letterMatch[1];
        }

        // Case 3: Value is the full option text
        for (const letter in optionsByLetter) {
            if (optionsByLetter[letter] && optionsByLetter[letter]?.toUpperCase() === upperValue) {
                return letter;
            }
        }
        return null;
      };

      const rawCorrect = questionData.correctAnswer;
      const rawSelected = answers.get(id);

      const correctLetter = findLetterForValue(rawCorrect);
      const selectedLetter = findLetterForValue(rawSelected);
      
      const marks = Number(questionData.marks) || 1;
      totalMarks += marks;

      // Debug Logging
      console.groupCollapsed(`🧠 QID: ${id}`);
      console.log(`   correctRaw: '${rawCorrect}' → correctLetter: ${correctLetter || 'N/A'}`);
      console.log(`   selectedRaw: '${rawSelected}' → selectedLetter: ${selectedLetter || 'NOT ANSWERED'}`);
      
      if (correctLetter && correctLetter === selectedLetter) {
        score += marks;
        console.log(`   ✅ +${marks} marks`);
      } else {
        console.log(`   ❌ 0 marks`);
      }
      console.groupEnd();
    });

    const percentage = totalMarks > 0 ? (score / totalMarks) * 100 : 0;
    console.log(`📊 Final Score: ${score} / ${totalMarks} (${percentage.toFixed(2)}%)`);

    const seatNumber = `${examId}-${Math.floor(1000 + Math.random() * 9000)}`;
    const submittedAt = firebase.firestore.Timestamp.fromDate(new Date());

    const resultData: Result = {
      ...student,
      seatNumber,
      score,
      total: totalMarks,
      submittedAt,
      percentage: parseFloat(percentage.toFixed(2)),
    };

    console.log("💾 Saving result to Firestore...", resultData);
    const resultsRef = db.collection(`exams/${examId}/results`);
    await resultsRef.add(resultData);
    
    console.log("✅ Result saved successfully!");

    return resultData;

  } catch (error) {
    console.error("❌ CRITICAL ERROR during exam submission:", error);
    return null;
  }
};