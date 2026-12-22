export type IconName =
  | 'search'
  | 'user'
  | 'heart'
  | 'bag'
  | 'menu'
  | 'close'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'plus'
  | 'minus'
  | 'trash'
  | 'check'
  | 'lock'

export type ButtonVariant = 'primary' | 'accent' | 'secondary'

export type BadgeTone = 'accent' | 'primary' | 'neutral'

export type FilterGroupVariant = 'checkbox' | 'color' | 'size'

export interface BreadcrumbItem {
  label: string
  /** Son öğede boş bırakılır; bulunulan sayfayı gösterir */
  to?: string
}

export interface NavLink {
  label: string
  to: string
}

export interface NavGroup {
  title: string
  links: NavLink[]
}

export interface NavItem extends NavLink {
  groups: NavGroup[]
}
