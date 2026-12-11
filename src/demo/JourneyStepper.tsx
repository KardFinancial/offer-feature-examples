import type { Journey } from './journeys'

interface JourneyStepperProps {
  journey: Journey
  onStepChange: (step: number) => void
}

export function JourneyStepper({ journey, onStepChange }: JourneyStepperProps) {
  const { steps, currentStep } = journey
  const nextStep = steps[currentStep + 1]

  return (
    <section className="journey">
      <h2 className="journey__feature">{journey.feature}</h2>
      <p className="journey__summary">{journey.summary}</p>

      <ol className="journey__steps">
        {steps.map((step, index) => (
          <li key={index}>
            <button
              type="button"
              className="journey__step"
              aria-current={index === currentStep ? 'step' : undefined}
              onClick={() => onStepChange(index)}
            >
              {step.label}
            </button>
          </li>
        ))}
      </ol>

      <p className="journey__note">{steps[currentStep].note}</p>

      <div className="journey__controls">
        <button type="button" disabled={currentStep === 0} onClick={() => onStepChange(currentStep - 1)}>
          Back
        </button>
        <button type="button" disabled={currentStep === 0} onClick={() => onStepChange(0)}>
          Reset
        </button>
        {nextStep && (
          <button type="button" className="journey__next" onClick={() => onStepChange(currentStep + 1)}>
            Next: {nextStep.action}
          </button>
        )}
      </div>
    </section>
  )
}
