import type { CtaAction, Offer } from '../api/types'
import { formatExpiration, formatPurchaseChannel } from '../format'
import { Cta } from './Cta'
import { OfferLogo } from './OfferLogo'
import { ProgressBar } from './ProgressBar'
import { Reward } from './Reward'
import { Tags } from './Tags'

interface OfferCardProps {
  offer: Offer
  selected: boolean
  onSelect: () => void
  onCtaAction: (action: CtaAction) => Promise<void>
}

export function OfferCard({ offer, selected, onSelect, onCtaAction }: OfferCardProps) {
  const { name, purchaseChannel, expirationDate, components } = offer.attributes

  return (
    <article className="card" data-selected={selected}>
      <button
        type="button"
        className="card__select"
        aria-label={`Show details for ${name}`}
        onClick={onSelect}
      />

      <OfferLogo offer={offer} />

      <div className="card__body">
        <Tags tags={components?.tags} />
        <p className="card__name">{name}</p>
        <p className="card__meta">
          {formatPurchaseChannel(purchaseChannel)} · Ends {formatExpiration(expirationDate)}
        </p>
        {components?.shortDescription && <p className="card__meta">{components.shortDescription}</p>}
      </div>

      <div className="card__aside">
        <Reward offer={offer} />
        <Cta cta={components?.cta} onAction={onCtaAction} />
      </div>

      <ProgressBar progressBar={components?.progressBar} />
    </article>
  )
}
