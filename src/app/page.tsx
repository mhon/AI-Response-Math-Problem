'use client';

import { useState, useEffect } from 'react';
import generateMathProblem from '@/lib/mathProblemGenerator';
import {
  saveProblemToSupabase,
  saveSubmissionToSupabase,
} from '@/lib/supabaseMath';

export default function MathFeedback() {
  const [problem, setProblem] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState<number | null>(null);
  const [userAnswer, setUserAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);

  async function generateNewProblem() {
    const { problem_text, final_answer } = generateMathProblem();

    setProblem(problem_text);
    setCorrectAnswer(final_answer);
    setUserAnswer(null);
    setFeedback('');

    const savedSession = await saveProblemToSupabase(problem_text, final_answer);
    setSessionId(savedSession?.id ?? null);
  }

  async function submitAnswer() {
    console.log('Submitting answer:', userAnswer, correctAnswer, sessionId);

    if (userAnswer === null || correctAnswer === null) return;

    const prompt = `The user answered ${userAnswer}. The correct answer is ${correctAnswer}. Give helpful feedback.`;

    const response = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API error:', errorText);
      setFeedback('OpenAI quota exceeded. Please check your usage and billing.TEST');
      return;
    }

    const data = await response.json();
    setFeedback(data.feedback);

    if (sessionId) {
      console.log('Saving submission to Supabase...');
      await saveSubmissionToSupabase(
        sessionId,
        userAnswer,
        userAnswer === correctAnswer,
        data.feedback
      );
    }
  }

  useEffect(() => {
    generateNewProblem();
  }, []);

  return (
    <div className="p-4 text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Math Problem Generator</h1>

      {problem && <p className="font-bold text-xl text-gray-700 mb-4">{problem}</p>}

      <input
        type="number"
        value={userAnswer ?? ''}
        onChange={(e) => setUserAnswer(e.target.value === '' ? null : Number(e.target.value))}
        placeholder="Enter your answer"
        className="border rounded-lg p-3 w-[300px] mx-auto text-center mb-4"
      />

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-4">
        <button
          onClick={generateNewProblem}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full w-[300px] mx-auto"
        >
          Generate New Problem
        </button>
        <button
          onClick={submitAnswer}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full w-[300px] mx-auto"
        >
          Submit Answer
        </button>
      </div>

      {feedback && <p className="text-lg font-medium text-gray-800">{feedback}</p>}
    </div>
  );
}