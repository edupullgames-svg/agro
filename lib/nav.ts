import {
  LayoutDashboard,
  Sprout,
  Beef,
  Store,
  ClipboardList,
  Bell,
  UserRound,
  Users,
  ShieldCheck,
  BarChart3,
  Settings,
  type LucideIcon,
} from 'lucide-react'
import type { UserRole } from './types'

export interface NavItem {
  href: string
  label: string
  /** Short label used on the mobile bottom navigation. */
  short: string
  icon: LucideIcon
}

const farmerNav: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', short: 'Home', icon: LayoutDashboard },
  { href: '/crops', label: 'Crops', short: 'Crops', icon: Sprout },
  { href: '/livestock', label: 'Livestock', short: 'Stock', icon: Beef },
  { href: '/marketplace', label: 'Marketplace', short: 'Market', icon: Store },
  { href: '/orders', label: 'Orders', short: 'Orders', icon: ClipboardList },
  { href: '/notifications', label: 'Notifications', short: 'Alerts', icon: Bell },
  { href: '/profile', label: 'Profile', short: 'Profile', icon: UserRound },
]

const buyerNav: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', short: 'Home', icon: LayoutDashboard },
  { href: '/marketplace', label: 'Marketplace', short: 'Market', icon: Store },
  { href: '/orders', label: 'My Orders', short: 'Orders', icon: ClipboardList },
  { href: '/notifications', label: 'Notifications', short: 'Alerts', icon: Bell },
  { href: '/profile', label: 'Profile', short: 'Profile', icon: UserRound },
]

const expertNav: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', short: 'Home', icon: LayoutDashboard },
  { href: '/marketplace', label: 'Marketplace', short: 'Market', icon: Store },
  { href: '/notifications', label: 'Notifications', short: 'Alerts', icon: Bell },
  { href: '/profile', label: 'Profile', short: 'Profile', icon: UserRound },
]

const adminNav: NavItem[] = [
  { href: '/admin', label: 'Overview', short: 'Home', icon: LayoutDashboard },
  { href: '/admin/users', label: 'Users', short: 'Users', icon: Users },
  { href: '/admin/marketplace', label: 'Listings', short: 'Market', icon: Store },
  { href: '/admin/orders', label: 'Orders', short: 'Orders', icon: ClipboardList },
  { href: '/admin/crops', label: 'Crops', short: 'Crops', icon: Sprout },
  { href: '/admin/livestock', label: 'Livestock', short: 'Stock', icon: Beef },
  { href: '/admin/reports', label: 'Reports', short: 'Reports', icon: BarChart3 },
  { href: '/admin/settings', label: 'Settings', short: 'Config', icon: Settings },
]

export function getNavForRole(role: UserRole | undefined | null): NavItem[] {
  switch (role) {
    case 'buyer':
      return buyerNav
    case 'expert':
      return expertNav
    case 'admin':
      return adminNav
    case 'farmer':
    default:
      return farmerNav
  }
}

export const ROLE_LABELS: Record<UserRole, string> = {
  farmer: 'Producer',
  buyer: 'Buyer',
  expert: 'Agronomist',
  admin: 'Administrator',
}

export const ROLE_ICONS: Record<UserRole, LucideIcon> = {
  farmer: Sprout,
  buyer: Store,
  expert: ShieldCheck,
  admin: ShieldCheck,
}
