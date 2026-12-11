export interface Journey {
  offerId: string
  feature: string
  summary: string
  currentStep: number
  steps: Array<JourneyStep>
}

export interface JourneyStep {
  label: string
  action: string | null
  note: string
}

export async function getJourneys(): Promise<Array<Journey>> {
  const response = await fetch('/mock/journeys')
  return response.json()
}

export async function setJourneyStep(offerId: string, step: number): Promise<Array<Journey>> {
  const response = await fetch(`/mock/journeys/${offerId}/steps/${step}`, { method: 'PUT' })
  return response.json()
}
