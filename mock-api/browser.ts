import type { Offer } from '../src/api/types'

interface Journey {
  offerId: string
  feature: string
  summary: string
  steps: Array<{
    label: string
    action: string | null
    event: string | null
    note: string
    offer: Offer | null
  }>
}

const OFFERS_PATH = '/v2/issuers/demo-issuer/users/demo-user/offers'
const JOURNEYS_PATH = '/mock/journeys'

const journeyFiles = import.meta.glob<Journey>('./journeys/*.json', {
  eager: true,
  import: 'default',
})

const journeys = Object.keys(journeyFiles)
  .sort()
  .map((file) => journeyFiles[file])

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

const realFetch = window.fetch

window.fetch = async (input, init) => {
  const request = new Request(input, init)
  const body = route(request.method, new URL(request.url).pathname)

  if (body === undefined) return realFetch(input, init)
  return Response.json(body)
}
