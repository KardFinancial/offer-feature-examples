import type { Offer, Reward } from './api/types'

export function formatReward({ type, value }: Reward) {
  return type === 'PERCENT' ? `${value}% cash back` : `$${value.toFixed(2)} cash back`
}

export function formatPurchaseChannel(channels: Offer['attributes']['purchaseChannel']) {
  const online = channels.includes('ONLINE')
  const inStore = channels.includes('INSTORE')
  if (online && inStore) return 'Online & in-store'
  return online ? 'Online' : 'In-store'
}

export function formatExpiration(expirationDate: string) {
  return new Date(expirationDate).toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
  })
}
