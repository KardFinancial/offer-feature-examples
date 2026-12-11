import type { Connect, Plugin } from 'vite'
import actions from './actions.json'
import offers from './offers.json'

const OFFERS_PATH = '/v2/issuers/demo-issuer/users/demo-user/offers'

const actionResponses: Record<string, unknown> = actions

const respond: Connect.NextHandleFunction = (req, res, next) => {
  const { pathname } = new URL(req.url ?? '', 'http://localhost')

  let body: unknown
  if (req.method === 'GET' && pathname === OFFERS_PATH) body = offers
  if (req.method === 'POST') body = actionResponses[pathname]

  if (body === undefined) return next()
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

export const mockApi = (): Plugin => ({
  name: 'mock-api',
  configureServer: (server) => {
    server.middlewares.use(respond)
  },
  configurePreviewServer: (server) => {
    server.middlewares.use(respond)
  },
})
