import type { Offer } from '../api/types'
import { InlineSvg } from './InlineSvg'

interface OfferLogoProps {
  offer: Offer
}

export function OfferLogo({ offer }: OfferLogoProps) {
  const { assets, components } = offer.attributes
  const logoUrl = assets.find((asset) => asset.type === 'IMG_VIEW')?.url
  const logoFlare = components?.logoFlare

  return (
    <div className="logo">
      <img className="logo__image" src={logoUrl} alt="" data-border={logoFlare?.borderColor} />
      {logoFlare?.badge && (
        <InlineSvg
          className="logo__badge"
          svg={logoFlare.badge.icon}
          data-position={logoFlare.badge.position}
        />
      )}
    </div>
  )
}
