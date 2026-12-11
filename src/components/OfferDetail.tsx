import type { CtaAction, Offer } from '../api/types'
import { formatExpiration, formatPurchaseChannel } from '../format'
import { Cta } from './Cta'
import { OfferLogo } from './OfferLogo'
import { ProgressBar } from './ProgressBar'
import { Reward } from './Reward'
import { Tags } from './Tags'

interface OfferDetailProps {
  offer: Offer
  onCtaAction: (action: CtaAction) => Promise<void>
}

export function OfferDetail({ offer, onCtaAction }: OfferDetailProps) {
  const { name, description, terms, purchaseChannel, expirationDate, components } = offer.attributes

  return (
    <article className="detail">
      <header className="detail__header">
        <OfferLogo offer={offer} />
        <div>
          <Tags tags={components?.detailTags} />
          <h2 className="detail__name">{name}</h2>
          <Reward offer={offer} />
        </div>
      </header>

      <p className="detail__meta">
        {formatPurchaseChannel(purchaseChannel)} · Ends {formatExpiration(expirationDate)}
      </p>

      <p>{components?.longDescription || description}</p>

      <ProgressBar progressBar={components?.progressBar} placement="details" />

      <Cta cta={components?.cta} onAction={onCtaAction} />

      {terms && <p className="detail__terms">{terms}</p>}
    </article>
  )
}
