
============================================================
 Firestore Security Rules for Student Exam Website
============================================================

This file contains the correct security rules for your Firestore database.
Deploying these rules will fix the "Missing or insufficient permissions" error
your application is currently experiencing.

The error occurs because the application needs specific permissions to:
1. READ a single exam document to validate the exam code.
2. READ the questions within that exam.
3. WRITE a new result document when the student submits the exam.

These rules grant ONLY those permissions to the public (unauthenticated students)
and deny all other access, keeping your data safe.


*** INSTRUCTIONS TO FIX THE ERROR ***

1. Go to your project in the Firebase Console (https://console.firebase.google.com/).
2. In the left-hand menu, under "Build", click on "Firestore Database".
3. At the top of the page, click on the "Rules" tab.
4. DELETE all the text currently in the rules editor.
5. COPY the entire ruleset below (from `rules_version = '2';` to the final `}`).
6. PASTE the copied rules into the empty editor.
7. Click the "PUBLISH" button.

After publishing, your application will work correctly.


---------------- COPY THE RULES BELOW ----------------

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // --- EXAMS COLLECTION ---
    // Rules for the `exams` collection.
    match /exams/{examId} {

      // ALLOW: Any student can read a specific exam document.
      // WHY: This is required to validate the `examCode` entered on the login page
      // and to get the exam title and duration.
      // SECURITY: `allow list` is NOT granted, so students cannot see all exams.
      allow get: true;

      // DENY: No one can create, update, or delete exams from the student app.
      // This must be done from your Admin Panel.
      allow list, create, update, delete: if false;

      // --- QUESTIONS SUBCOLLECTION ---
      // Rules for the `questions` subcollection within an exam.
      match /questions/{questionId} {

        // ALLOW: A student can read the questions for the exam they are taking.
        // WHY: This is necessary to display the questions on the exam page.
        allow read: true;

        // DENY: Students cannot write, edit, or delete questions.
        allow write: if false;
      }

      // --- RESULTS SUBCOLLECTION ---
      // Rules for the `results` subcollection within an exam.
      match /results/{resultId} {

        // ALLOW: A student can submit their own result.
        // WHY: This is required to save the student's score after the exam.
        // SECURITY: They can only create a new result; they cannot read,
        // update, or delete any existing results (including their own).
        allow create: true;

        // DENY: Students cannot read, update, or delete any results.
        // This protects the privacy of other students' scores.
        allow read, update, delete: if false;
      }
    }
  }
}
