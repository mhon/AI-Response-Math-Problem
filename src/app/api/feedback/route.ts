// src/app/api/feedback/route.ts

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  const { prompt } = await req.json();
  console.log('Prompt received:', prompt);

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    });

    const feedback = completion.choices[0].message?.content;
    console.log('OpenAI response:', completion);
    return Response.json({ feedback });
  } catch (error) {
    console.error('OpenAI error:', error);
    return Response.json({ error: 'Failed to generate feedback' }, { status: 500 });
  }
}