// src/app/page.tsx
'use client';

import { useState } from 'react';
import generateMathProblem from '../lib/mathProblemGenerator';
import supabase from '../lib/supabaseClient';

const Home = () => {
  const [problem, setProblem] = useState<string>('');
  const [answer, setAnswer] = useState<number | null>(null);
  const [userAnswer, setUserAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>('');

  const generateNewProblem = async () => {
    const { problem_text, final_answer } = generateMathProblem();
    setProblem(problem_text);
    setAnswer(final_answer);

    const { error } = await supabase
      .from('math_problem_sessions')
      .insert([{ problem_text, final_answer }]);

    if (error) console.error('Error saving problem to Supabase:', error.message);
  };

  const submitAnswer = async () => {
    const isCorrect = userAnswer === answer;
    setFeedback(isCorrect ? '✅ Correct! Great job!' : '❌ Oops, try again.');

    await supabase.from('math_problem_submissions').insert([
      {
        session_id: answer, // replace with real session id when available
        user_answer: userAnswer as number,
        is_correct: isCorrect,
      },
    ]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center space-y-6 mx-auto">
        
        {/* Profile Image */}

        <img
          src="Raymond Bastasa.png" // Your profile image
          alt="Raymond Bastasa"
          style={{ maxWidth: "150px", maxHeight: "150px" }} // Custom size
          className="rounded-full object-cover"
        />

        {/* Name */}
        <div className="text-3xl font-semibold text-center bg-blue-500 text-white p-4 mb-6 rounded-md">
          Raymond Bastasa
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800">Math Problem Generator</h1>

        {/* Problem */}
        {problem && <p className="font-bold text-xl text-gray-700">{problem}</p>}

        {/* Input (compact + centered) */}
        <input
          type="number"
          value={userAnswer ?? ''}
          onChange={(e) => setUserAnswer(e.target.value === '' ? null : Number(e.target.value))}
          placeholder="Enter your answer"
          className="border rounded-lg p-3 w-full max-w-xs mx-auto text-center focus:outline-none focus:ring-2 focus:ring-blue-400 mb-6"
        />

        {/* Buttons (match input width) */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={generateNewProblem}
            className="bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-600 transition w-full max-w-xs mx-auto"
          >
            Generate New Problem
          </button>
          <button
            onClick={submitAnswer}
            className="bg-green-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-600 transition w-full max-w-xs mx-auto"
          >
            Submit Answer
          </button>
          
        </div>







        {/* Feedback */}
        {feedback && <p className="text-lg font-medium text-gray-800">{feedback}</p>}
      </div>
    </div>
  );
};

export default Home;
