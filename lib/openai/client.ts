interface OpenAIRequest {
  model: string;
  messages: { role: string; content: string }[];
  temperature?: number;
  max_tokens?: number;
}

interface OpenAIResponse {
  content: string | null;
  error?: string;
  errorCode?: string;
}

export async function callOpenAI(request: OpenAIRequest): Promise<OpenAIResponse> {
  const apiKey = process.env.OPENAI_API_KEY;
  const projectId = process.env.OPENAI_PROJECT_ID;

  if (!apiKey) {
    return { content: null, error: 'OPENAI_API_KEY not set', errorCode: 'missing_key' };
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
  };

  // Project keys may need the project header
  if (projectId) {
    headers['OpenAI-Project'] = projectId;
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers,
    body: JSON.stringify(request),
  });

  const data = await response.json();

  if (!response.ok) {
    const errorMsg = data.error?.message || `HTTP ${response.status}`;
    const errorCode = data.error?.code || 'unknown';
    console.error(`OpenAI API error (${response.status}):`, errorMsg);
    return { content: null, error: errorMsg, errorCode };
  }

  return { content: data.choices?.[0]?.message?.content || null };
}
