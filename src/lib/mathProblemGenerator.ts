// src/lib/mathProblemGenerator.ts

function generateMathProblem() {
  const operation = Math.random() > 0.5 ? 'addition' : 'subtraction'; // Randomly choose addition or subtraction

  const num1 = Math.floor(Math.random() * 20) + 1; // Random number between 1 and 20
  const num2 = Math.floor(Math.random() * 20) + 1; // Random number between 1 and 20

  let problem_text = '';
  let final_answer = 0;

  if (operation === 'addition') {
    problem_text = `${num1} + ${num2}`;
    final_answer = num1 + num2;
  } else {
    problem_text = `${num1} - ${num2}`;
    final_answer = num1 - num2;
  }

  return {
    problem_text,
    final_answer,
  };
}

export default generateMathProblem;
