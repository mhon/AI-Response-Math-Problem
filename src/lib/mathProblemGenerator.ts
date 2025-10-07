// src/lib/mathProblemGenerator.ts

function generateMathProblem() {
  const num1 = Math.floor(Math.random() * 20) + 1;
  const num2 = Math.floor(Math.random() * 20) + 1;
  const problem_text = `${num1} + ${num2}`;
  const final_answer = num1 + num2;

  return { problem_text, final_answer };
}

export default generateMathProblem;
