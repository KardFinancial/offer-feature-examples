export interface Offer {
  type: string
  id: string
  attributes: {
    name: string
    description?: string
    terms?: string
    purchaseChannel: Array<'ONLINE' | 'INSTORE'>
    userReward: Reward
    assets: Array<Asset>
    expirationDate: string
    websiteUrl?: string
    components?: OfferComponents
  }
}

export interface Reward {
  type: 'PERCENT' | 'FLAT'
  value: number
}

export interface Asset {
  type: string
  url: string
}

export interface OfferComponents {
  shortDescription?: string
  longDescription?: string
  baseReward?: string
  boostedReward?: string
  cta?: Cta
  tags?: Array<string>
  detailTags?: Array<string>
  logoFlare?: LogoFlare
  progressBar?: ProgressBar
}

export interface Cta {
  buttonText: string
  buttonStyle?: 'PRIMARY' | 'SECONDARY' | 'DISABLED'
  startIcon?: string
  action?: CtaAction
}

export interface CtaAction {
  url: string
  method: string
}

export interface LogoFlare {
  borderColor?: 'PRIMARY' | 'SECONDARY'
  badge?: {
    icon: string
    position: 'TOP_RIGHT' | 'TOP_LEFT' | 'BOTTOM_RIGHT' | 'BOTTOM_LEFT'
  }
}

export interface ProgressBar {
  total: number
  currentProgress: number
  label: string
  segmented: boolean
  labels: {
    default: ProgressBarLabels
    details?: ProgressBarLabels
  }
  segments?: {
    default?: ProgressBarSegment
    details?: ProgressBarSegment
    progress?: Array<{ completed: number; total: number }>
  }
}

export interface ProgressBarLabels {
  left?: string
  right?: string
}

export interface ProgressBarSegment {
  icon?: string
  position?: 'LEFT' | 'RIGHT' | 'FULL_WIDTH'
  separator?: 'LINE'
  selection?: 'CURRENT' | 'CURRENT_AND_BELOW'
  labels?: Array<{ title?: string; description?: string }>
}
