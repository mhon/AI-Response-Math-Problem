import supabase from './supabaseClient';

export async function saveProblemToSupabase(problem_text: string, correct_answer: number) {
  const { data, error } = await supabase
    .from('math_problem_sessions')
    .insert([
      {
        problem_text,
        correct_answer,
        difficulty_level: 'easy',
      },
    ])
    .select();

  if (error) console.error('Error saving problem:', error);
  return data?.[0];
}

export async function saveSubmissionToSupabase(
  session_id: string,
  user_answer: number,
  is_correct: boolean,
  feedback_text: string
) {
  const { data, error } = await supabase
    .from('math_problem_submissions')
    .insert([
      {
        session_id,
        user_answer,
        is_correct,
        feedback_text,
      },
    ])
    .select();

  if (error) console.error('Error saving submission:', error);
  return data?.[0];
}