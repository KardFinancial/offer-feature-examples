import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Connect, Plugin } from 'vite'

interface Journey {
  offerId: string
  feature: string
  summary: string
  steps: Array<{ label: string; action: string | null; event: string | null; note: string; offer: unknown }>
}

const OFFERS_PATH = '/v2/issuers/demo-issuer/users/demo-user/offers'
const JOURNEYS_PATH = '/mock/journeys'
const JOURNEYS_DIR = join(import.meta.dirname, 'journeys')

const journeys: Array<Journey> = readdirSync(JOURNEYS_DIR)
  .sort()
  .map((file) => JSON.parse(readFileSync(join(JOURNEYS_DIR, file), 'utf8')))

const currentStep = new Map(journeys.map((journey) => [journey.offerId, 0]))

const currentOffer = (journey: Journey) => journey.steps[currentStep.get(journey.offerId)!].offer

function listOffers() {
  return { data: journeys.map(currentOffer).filter(Boolean) }
}

function callCtaAction(offerId: string, event: string) {
  const journey = journeys.find((candidate) => candidate.offerId === offerId)
  if (!journey) return undefined

  const nextStep = currentStep.get(offerId)! + 1
  if (journey.steps[nextStep]?.event !== event) return undefined

  currentStep.set(offerId, nextStep)
  return {
    data: { type: 'attribution', id: `${offerId}-${event}` },
    included: [currentOffer(journey)],
  }
}

function listJourneys() {
  return journeys.map(({ offerId, feature, summary, steps }) => ({
    offerId,
    feature,
    summary,
    currentStep: currentStep.get(offerId),
    steps: steps.map(({ label, action, note }) => ({ label, action, note })),
  }))
}

function setJourneyStep(offerId: string, step: number) {
  const journey = journeys.find((candidate) => candidate.offerId === offerId)
  if (!journey?.steps[step]) return undefined

  currentStep.set(offerId, step)
  return listJourneys()
}

function route(method: string, pathname: string) {
  if (method === 'GET' && pathname === OFFERS_PATH) return listOffers()
  if (method === 'GET' && pathname === JOURNEYS_PATH) return listJourneys()

  const ctaAction = pathname.match(`^${OFFERS_PATH}/([^/]+)/(activate|boost)$`)
  if (method === 'POST' && ctaAction) return callCtaAction(ctaAction[1], ctaAction[2])

  const journeyStep = pathname.match(`^${JOURNEYS_PATH}/([^/]+)/steps/(\\d+)$`)
  if (method === 'PUT' && journeyStep) return setJourneyStep(journeyStep[1], Number(journeyStep[2]))

  return undefined
}

const respond: Connect.NextHandleFunction = (req, res, next) => {
  const { pathname } = new URL(req.url ?? '', 'http://localhost')
  const body = route(req.method ?? 'GET', pathname)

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
