// Array of quiz questions and their correct answers
const quizQuestions = [
  {
    question: "What is the full form of CPU?",
    answer: "central processing unit"
  },
  {
    question: "Which planet is closest to the Sun?",
    answer: "mercury"
  },
  {
    question: "How many bits are there in 1 byte?",
    answer: "8"
  },
  {
    question: "Which language is mainly used to make web pages interactive?",
    answer: "javascript"
  },
  {
    question: "What is 15 + 25?",
    answer: "40"
  }
];

// Function to run the quiz game
function runQuiz() {
  let score = 0; // keeps track of correct answers

  alert("Welcome to Prompt Quizzer! Answer the following " + quizQuestions.length + " questions.");

  // Loop through each question one by one
  for (let i = 0; i < quizQuestions.length; i++) {
    const userAnswer = prompt("Question " + (i + 1) + ": " + quizQuestions[i].question);

    // If the user clicks Cancel
    if (userAnswer === null) {
      alert("Question skipped! The correct answer is: " + quizQuestions[i].answer);
      continue;
    }

    // Remove extra spaces and convert to lowercase before checking
    const cleanedAnswer = userAnswer.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (cleanedAnswer === correctAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // Show the final score at the end
  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

// Start the quiz when the script runs
runQuiz();
