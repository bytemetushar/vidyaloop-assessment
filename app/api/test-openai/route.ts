import { NextResponse } from 'next/server';
import { callOpenAI } from '@/lib/openai/client';

export async function GET() {
  const apiKey = process.env.OPENAI_API_KEY;
  const projectId = process.env.OPENAI_PROJECT_ID;

  if (!apiKey) {
    return NextResponse.json({
      status: 'error',
      message: 'OPENAI_API_KEY is not set in environment variables',
    });
  }

  const maskedKey = apiKey.substring(0, 8) + '...' + apiKey.substring(apiKey.length - 4);

  // First test: list models
  try {
    const headers: Record<string, string> = {
      'Authorization': `Bearer ${apiKey}`,
    };
    if (projectId) {
      headers['OpenAI-Project'] = projectId;
    }

    const modelsRes = await fetch('https://api.openai.com/v1/models', { headers });
    const modelsData = await modelsRes.json();

    if (!modelsRes.ok) {
      return NextResponse.json({
        status: 'error',
        step: 'list_models',
        message: `Models API error: ${modelsData.error?.message || 'Unknown'}`,
        errorCode: modelsData.error?.code,
        keyPrefix: maskedKey,
        projectId: projectId || '(not set)',
        httpStatus: modelsRes.status,
      });
    }

    // Second test: actual completion
    const aiResult = await callOpenAI({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: 'Say "hello" in one word.' }],
      max_tokens: 10,
    });

    if (aiResult.error) {
      return NextResponse.json({
        status: 'error',
        step: 'chat_completion',
        message: `Chat API error: ${aiResult.error}`,
        errorCode: aiResult.errorCode,
        keyPrefix: maskedKey,
        projectId: projectId || '(not set)',
        modelsAvailable: modelsData.data?.length || 0,
      });
    }

    return NextResponse.json({
      status: 'ok',
      message: 'API key is fully working',
      keyPrefix: maskedKey,
      projectId: projectId || '(not set)',
      modelsAvailable: modelsData.data?.length || 0,
      testResponse: aiResult.content,
    });
  } catch (error) {
    return NextResponse.json({
      status: 'error',
      message: `Network error: ${error instanceof Error ? error.message : 'Unknown'}`,
      keyPrefix: maskedKey,
      projectId: projectId || '(not set)',
    });
  }
}
