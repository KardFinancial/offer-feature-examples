import { useEffect, useState } from 'react'
import { callCtaAction, getOffers } from './api/client'
import type { CtaAction, Offer } from './api/types'
import { OfferCard } from './components/OfferCard'
import { OfferDetail } from './components/OfferDetail'
import { JourneyStepper } from './demo/JourneyStepper'
import { getJourneys, setJourneyStep } from './demo/journeys'
import type { Journey } from './demo/journeys'

export function App() {
  const [offers, setOffers] = useState<Array<Offer>>([])
  const [journeys, setJourneys] = useState<Array<Journey>>([])
  const [selectedId, setSelectedId] = useState<string>()

  useEffect(() => {
    getOffers().then(setOffers)
    getJourneys().then((loaded) => {
      setJourneys(loaded)
      setSelectedId(loaded[0]?.offerId)
    })
  }, [])

  const handleCtaAction = async (action: CtaAction) => {
    const updatedOffers = await callCtaAction(action)
    setOffers((current) =>
      current.map((offer) => updatedOffers.find((updated) => updated.id === offer.id) ?? offer),
    )
    setJourneys(await getJourneys())
  }

  const handleStepChange = async (offerId: string, step: number) => {
    setJourneys(await setJourneyStep(offerId, step))
    setOffers(await getOffers())
  }

  const offerById = (offerId?: string) => offers.find((offer) => offer.id === offerId)
  const selectedJourney = journeys.find((journey) => journey.offerId === selectedId)
  const selectedOffer = offerById(selectedId)

  return (
    <main className="layout">
      <section className="offer-list">
        {journeys.map(({ offerId }) => {
          const offer = offerById(offerId)
          return (
            <div key={offerId}>
              <code className="offer-id">{offerId}</code>
              {offer ? (
                <OfferCard
                  offer={offer}
                  selected={offerId === selectedId}
                  onSelect={() => setSelectedId(offerId)}
                  onCtaAction={handleCtaAction}
                />
              ) : (
                <button
                  type="button"
                  className="offer-gone"
                  data-selected={offerId === selectedId}
                  onClick={() => setSelectedId(offerId)}
                >
                  No longer returned by the API
                </button>
              )}
            </div>
          )
        })}
      </section>

      {selectedJourney && (
        <aside className="inspector">
          <JourneyStepper
            journey={selectedJourney}
            onStepChange={(step) => handleStepChange(selectedJourney.offerId, step)}
          />
          {selectedOffer && (
            <>
              <OfferDetail offer={selectedOffer} onCtaAction={handleCtaAction} />
              <pre className="json">{JSON.stringify(selectedOffer, null, 2)}</pre>
            </>
          )}
        </aside>
      )}
    </main>
  )
}
