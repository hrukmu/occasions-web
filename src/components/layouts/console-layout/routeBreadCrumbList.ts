import { DynamicOrganizationBreadcrumb, DynamicUserBreadcrumb } from './breadcrumbsConfig'

interface BreadcrumbConfig {
  path: string
  breadcrumb: string | React.ComponentType<{ match: { pathname: string; params: Record<string, string> } }>
}

export const routeBreadCrumbList: BreadcrumbConfig[] = [
  { path: '/occasions', breadcrumb: 'Occasions' },
  { path: '/settings', breadcrumb: 'Settings' },
  { path: '/settings/organizations', breadcrumb: 'Organizations' },
  { path: '/settings/users', breadcrumb: 'Users' },
  { path: '/settings/organizations/:id', breadcrumb: DynamicOrganizationBreadcrumb },
  { path: '/settings/users/:id', breadcrumb: DynamicUserBreadcrumb },
]
