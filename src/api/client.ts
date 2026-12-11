import type { CtaAction, Offer, OfferComponents } from './types'

const OFFERS_URL = '/v2/issuers/demo-issuer/users/demo-user/offers'

const SUPPORTED_COMPONENTS: Array<keyof OfferComponents> = [
  'shortDescription',
  'longDescription',
  'baseReward',
  'boostedReward',
  'cta',
  'tags',
  'detailTags',
  'logoFlare',
  'progressBar',
]

export async function getOffers(): Promise<Array<Offer>> {
  const query = new URLSearchParams(
    SUPPORTED_COMPONENTS.map((component) => ['supportedComponents', component]),
  )
  const response = await fetch(`${OFFERS_URL}?${query}`)
  if (!response.ok) throw new Error(`GET offers failed: ${response.status}`)
  const body: { data: Array<Offer> } = await response.json()
  return body.data
}

export async function callCtaAction(action: CtaAction): Promise<Array<Offer>> {
  const response = await fetch(action.url, { method: action.method })
  if (!response.ok) throw new Error(`${action.method} ${action.url} failed: ${response.status}`)
  const body: { included?: Array<Offer> } = await response.json()
  return body.included ?? []
}
