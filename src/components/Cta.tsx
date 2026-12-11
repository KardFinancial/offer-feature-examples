import { useState } from 'react'
import type { Cta as CtaComponent, CtaAction } from '../api/types'
import { InlineSvg } from './InlineSvg'

interface CtaProps {
  cta?: CtaComponent
  onAction: (action: CtaAction) => Promise<void>
}

export function Cta({ cta, onAction }: CtaProps) {
  const [pending, setPending] = useState(false)

  if (!cta) return null

  const handleClick = async () => {
    if (!cta.action) return
    setPending(true)
    try {
      await onAction(cta.action)
    } finally {
      setPending(false)
    }
  }

  return (
    <button
      type="button"
      className="cta"
      data-style={cta.buttonStyle ?? 'PRIMARY'}
      disabled={pending || cta.buttonStyle === 'DISABLED'}
      onClick={handleClick}
    >
      {cta.startIcon && <InlineSvg className="cta__icon" svg={cta.startIcon} />}
      {cta.buttonText}
    </button>
  )
}
