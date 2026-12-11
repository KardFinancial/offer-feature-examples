import type { Offer } from '../api/types'
import { formatReward } from '../format'

interface RewardProps {
  offer: Offer
}

export function Reward({ offer }: RewardProps) {
  const { components, userReward } = offer.attributes

  if (components?.boostedReward) {
    return (
      <p className="reward">
        <s className="reward__base">{components.baseReward}</s> {components.boostedReward}
      </p>
    )
  }

  return <p className="reward">{components?.baseReward || formatReward(userReward)}</p>
}
