import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js'
import { defineHandler } from 'nuxt/server'
import { z } from 'zod'

function phrasebookServer() {
  const server = new McpServer({ name: 'urdu-phrasebook', version: '0.1.0' })
  server.registerTool('search_phrases', {
    description: 'Find phrases in the Urdu phrasebook by words or situation. With no arguments it lists them all.',
    inputSchema: {
      query: z.string().optional().describe('Words from the phrase, in English, roman Urdu or Urdu, such as "bill".'),
      situation: z.enum(SITUATIONS).optional().describe('Leave it out to search every situation.'),
    },
    annotations: { readOnlyHint: true },
  }, args => ({ content: [{ type: 'text', text: JSON.stringify(searchPhrases(args)) }] }))
  return server
}

export default defineHandler(async (event) => {
  // Stateless: no session to resume, so there is no event stream to open with GET.
  if (event.req.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } })
  }
  const origin = event.req.headers.get('origin')
  if (origin && event.req.headers.get('sec-fetch-site') !== 'same-origin' && URL.parse(origin)?.host !== event.url.host) {
    return new Response(null, { status: 403 })
  }
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true })
  await phrasebookServer().connect(transport)
  return transport.handleRequest(event.req)
})
