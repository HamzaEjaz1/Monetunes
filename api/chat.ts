import { MONETUNES_KNOWLEDGE } from '../server/knowledge.ts'

type ChatMessage = { role: 'user' | 'assistant'; content: string }

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    return Response.json(
      { error: 'GROQ_API_KEY is not set on the server.' },
      { status: 500 },
    )
  }

  try {
    const body = (await request.json()) as { messages?: ChatMessage[] }
    const history = (body.messages ?? [])
      .filter(
        (message) =>
          message &&
          (message.role === 'user' || message.role === 'assistant') &&
          typeof message.content === 'string',
      )
      .slice(-10)
      .map((message) => ({
        role: message.role,
        content: message.content.slice(0, 2000),
      }))

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        temperature: 0.7,
        max_tokens: 520,
        messages: [{ role: 'system', content: MONETUNES_KNOWLEDGE }, ...history],
      }),
    })

    const data = (await response.json()) as {
      error?: { message?: string }
      choices?: Array<{ message?: { content?: string } }>
    }

    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || 'Groq request failed.' },
        { status: response.status },
      )
    }

    const reply = data.choices?.[0]?.message?.content?.trim() || 'I could not generate a reply.'
    return Response.json({ reply })
  } catch {
    return Response.json(
      { error: 'The chat service is unavailable right now.' },
      { status: 500 },
    )
  }
}
