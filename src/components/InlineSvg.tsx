import type { ComponentProps } from 'react'

interface InlineSvgProps extends ComponentProps<'span'> {
  svg: string
}

export function InlineSvg({ svg, ...spanProps }: InlineSvgProps) {
  return <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} {...spanProps} />
}
