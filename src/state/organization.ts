import { atom } from 'jotai'
import { ORGANIZATION_DELETE_DEFAULT, ORGANIZATION_FORM_DEFAULT } from '@/constants'
import { DeleteOrganizationModalValues, OrganizationFormSchema, OrganizationShort } from '@/types'

export const selectedGlobalOrganizationsState = atom<OrganizationShort[]>([])
export const selectedGlobalOrganizationIdsState = atom((get) => get(selectedGlobalOrganizationsState).map(({ id }) => id))
export const organizationFormValuesState = atom<OrganizationFormSchema>(ORGANIZATION_FORM_DEFAULT)
export const organizationDeleteValuesState = atom<DeleteOrganizationModalValues>(ORGANIZATION_DELETE_DEFAULT)
