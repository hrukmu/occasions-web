import { DatagridState, DeleteOrganizationModalValues, OrganizationFormSchema, OrganizationStatus } from '@/types'

export const localStorageOrgsKey = 'selected_global_orgs'
export const organizationStatuses: OrganizationStatus[] = [OrganizationStatus.Active, OrganizationStatus.Inactive]

export const ORGANIZATIONS_DATAGRID_STORAGE_KEY = 'organizations-datagrid-state'
export const ORGANIZATIONS_DATAGRID_DEFAULT_STATE: DatagridState = {
  columns: {
    columnVisibilityModel: { 'organization.id': false, 'organization.createdOn': false, editActions: false },
    dimensions: {
      editActions: { width: 100 },
      'organization.id': { width: 70 },
      'organization.title': { width: 150 },
      'organization.status': { width: 100 },
      'organization.websiteUrl': { width: 200 },
      'user.adminContactForOrgs': { width: 150 },
      'organization.hqPhoneNumber': { width: 200 },
      'organization.notes': { width: 200 },
      'organization.description': { width: 200 },
      'organization.hqStreetAddressOne': { width: 250 },
      'organization.hqStreetAddressTwo': { width: 250 },
      'organization.hqCity': { width: 250 },
      'organization.hqProvince': { width: 100 },
      'organization.hqZipCode': { width: 100 },
      'organization.hqCountry': { width: 100 },
    },
  },
  sorting: {
    sortModel: [{ field: 'organization.title', sort: 'asc' }],
  },
  filter: {
    filterModel: { items: [] },
  },
  density: 'standard',
  showCellBorders: false,
  showColumnBorders: false,
}

export const ORGANIZATION_FORM_DEFAULT: OrganizationFormSchema = {
  orgId: undefined,
  flow: null,
  title: '',
  description: '',
  websiteUrl: '',
  notes: '',
  status: null,
  hqStreetAddressOne: '',
  hqStreetAddressTwo: '',
  hqCity: '',
  hqProvince: '',
  hqZipCode: '',
  hqCountry: '',
  hqPhoneNumber: '',
}

export const ORGANIZATION_DELETE_DEFAULT: DeleteOrganizationModalValues = {
  orgId: undefined,
  orgTitle: '',
  flow: null,
}
