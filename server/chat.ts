import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { MONETUNES_KNOWLEDGE } from './knowledge.ts'

type ChatMessage = { role: 'user' | 'assistant'; content: string }

function readBody(req: IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

export function groqChatPlugin(apiKey: string | undefined): Plugin {
  return {
    name: 'groq-chat',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        await handleChat(req, res, apiKey)
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        await handleChat(req, res, apiKey)
      })
    },
  }
}

async function handleChat(
  req: IncomingMessage,
  res: ServerResponse,
  apiKey: string | undefined,
) {
  if (req.method !== 'POST') {
    res.statusCode = 405
    res.end('Method not allowed')
    return
  }

  if (!apiKey) {
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(
      JSON.stringify({
        error: 'Add GROQ_API_KEY to a .env file in the project root, then restart the dev server.',
      }),
    )
    return
  }

  try {
    const raw = await readBody(req)
    const body = JSON.parse(raw) as { messages?: ChatMessage[] }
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
      res.statusCode = response.status
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: data.error?.message || 'Groq request failed.' }))
      return
    }

    const reply = data.choices?.[0]?.message?.content?.trim() || 'I could not generate a reply.'
    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ reply }))
  } catch {
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'The chat service is unavailable right now.' }))
  }
}
