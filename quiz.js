
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "How many days are in a week?", answer: "7" },
  { question: "Which language runs in the browser? (JavaScript/Python)", answer: "javascript" },
  { question: "What is 5 + 3?", answer: "8" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    let userInput = prompt(`Question ${i + 1}: ${quizQuestions[i].question}`);

    if (userInput === null) {
      alert("Quiz cancelled.");
      return;
    }

    userInput = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (userInput === correctAnswer) {
      score++;

      alert("Correct! ✅");
    } else {
      alert(`Wrong! ❌ The correct answer is: ${quizQuestions[i].answer}`);
    }
      }}
      