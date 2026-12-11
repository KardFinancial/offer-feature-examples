import { useEffect, useState } from 'react'
import { callCtaAction, getOffers } from './api/client'
import type { CtaAction, Offer } from './api/types'
import { OfferCard } from './components/OfferCard'
import { OfferDetail } from './components/OfferDetail'

export function App() {
  const [offers, setOffers] = useState<Array<Offer>>([])
  const [selectedId, setSelectedId] = useState<string>()

  useEffect(() => {
    getOffers().then((loaded) => {
      setOffers(loaded)
      setSelectedId(loaded[0]?.id)
    })
  }, [])

  const handleCtaAction = async (action: CtaAction) => {
    const updatedOffers = await callCtaAction(action)
    setOffers((current) =>
      current.map((offer) => updatedOffers.find((updated) => updated.id === offer.id) ?? offer),
    )
  }

  const selected = offers.find((offer) => offer.id === selectedId)

  return (
    <main className="layout">
      <section className="offer-list">
        {offers.map((offer) => (
          <div key={offer.id}>
            <code className="offer-id">{offer.id}</code>
            <OfferCard
              offer={offer}
              selected={offer.id === selectedId}
              onSelect={() => setSelectedId(offer.id)}
              onCtaAction={handleCtaAction}
            />
          </div>
        ))}
      </section>

      {selected && (
        <aside className="inspector">
          <OfferDetail offer={selected} onCtaAction={handleCtaAction} />
          <pre className="json">{JSON.stringify(selected, null, 2)}</pre>
        </aside>
      )}
    </main>
  )
}
