import { Fragment } from 'react'
import type { ProgressBar as ProgressBarComponent, ProgressBarSegment } from '../api/types'
import { InlineSvg } from './InlineSvg'

interface ProgressBarProps {
  progressBar?: ProgressBarComponent
  placement?: 'default' | 'details'
}

export function ProgressBar({ progressBar, placement = 'default' }: ProgressBarProps) {
  if (!progressBar) return null

  const labels = progressBar.labels[placement] ?? progressBar.labels.default
  const total = Math.max(progressBar.total, 1)
  const current = Math.min(Math.max(progressBar.currentProgress, 0), total)

  if (!progressBar.segmented) {
    return (
      <div className="progress progress--row">
        <Label text={labels.left} />
        <Track fill={current / total} />
        <Label text={labels.right} />
      </div>
    )
  }

  const segment: ProgressBarSegment = progressBar.segments?.[placement] ??
    progressBar.segments?.default ?? { position: 'FULL_WIDTH' }

  const isActive = (index: number) =>
    segment.selection === 'CURRENT_AND_BELOW' ? index <= current : index < current

  const fillOf = (index: number) => {
    const progress = progressBar.segments?.progress?.[index]
    if (progress && progress.total > 0) return progress.completed / progress.total
    return isActive(index) ? 1 : 0
  }

  const indexes = Array.from({ length: total }, (_, index) => index)

  if (segment.position === 'FULL_WIDTH' && segment.separator === 'LINE') {
    return (
      <div className="progress progress--stacked">
        <div className="progress__segments">
          {indexes.map((index) => (
            <Fragment key={index}>
              {index > 0 && <span className="progress__connector" />}
              <SegmentIcon icon={segment.icon} active={isActive(index)} />
            </Fragment>
          ))}
        </div>
        <div className="progress__labels">
          {segment.labels?.map((label, index) => (
            <SegmentLabel key={index} text={label.title} active={isActive(index)} />
          ))}
        </div>
      </div>
    )
  }

  const segments = (
    <div className="progress__segments" data-position={segment.position}>
      {indexes.map((index) =>
        segment.icon ? (
          <SegmentIcon key={index} icon={segment.icon} active={isActive(index)} />
        ) : (
          <div key={index} className="progress__segment">
            <Track fill={fillOf(index)} />
            <SegmentLabel text={segment.labels?.[index]?.title} active={isActive(index)} />
          </div>
        ),
      )}
    </div>
  )

  if (segment.position === 'FULL_WIDTH') {
    return (
      <div className="progress progress--stacked">
        <div className="progress__labels">
          <Label text={labels.left} />
          <Label text={labels.right} />
        </div>
        {segments}
      </div>
    )
  }

  if (segment.position === 'LEFT') {
    return (
      <div className="progress progress--row">
        {segments}
        <Label text={labels.right} />
      </div>
    )
  }

  return (
    <div className="progress progress--row">
      <Label text={labels.left} />
      {segments}
    </div>
  )
}

function Track({ fill }: { fill: number }) {
  return (
    <div className="progress__track">
      <div className="progress__fill" style={{ width: `${fill * 100}%` }} />
    </div>
  )
}

function Label({ text }: { text?: string }) {
  return text ? <span className="progress__label">{text}</span> : null
}

function SegmentLabel({ text, active }: { text?: string; active: boolean }) {
  return text ? (
    <span className="progress__label" data-active={active}>
      {text}
    </span>
  ) : null
}

function SegmentIcon({ icon, active }: { icon?: string; active: boolean }) {
  return icon ? <InlineSvg className="progress__icon" svg={icon} data-active={active} /> : null
}
