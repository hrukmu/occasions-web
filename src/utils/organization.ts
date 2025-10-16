import {
  CreateOrganizationDto,
  Organization,
  OrganizationFormSchema,
  ModalFlow,
  OrganizationShort,
  UpdateOrganizationDto,
} from '@/types'
import { formatPhoneNumberForUseInForm } from './phone'

export const sortOrganizationsByTitle = (
  organizations: Organization[] | OrganizationShort[]
): Organization[] | OrganizationShort[] => {
  const mutableOrganizations = [...organizations]
  return mutableOrganizations.sort((a, b) => {
    const titleA = (a.title || '').toLowerCase()
    const titleB = (b.title || '').toLowerCase()

    if (titleA < titleB) {
      return -1
    } else if (titleA > titleB) {
      return 1
    } else {
      return 0
    }
  })
}

export const turnOrganizationIntoFormValues = (o: Organization, flow: ModalFlow): OrganizationFormSchema => {
  return {
    orgId: o.id,
    flow,
    title: o.title || '',
    websiteUrl: o.websiteUrl || '',
    description: o.description || '',
    hqPhoneNumber: formatPhoneNumberForUseInForm(o.hqPhoneNumber) || '',
    notes: o.notes || '',
    hqStreetAddressOne: o.hqStreetAddressOne || '',
    hqStreetAddressTwo: o.hqStreetAddressTwo || '',
    hqCity: o.hqCity || '',
    hqProvince: o.hqProvince || '',
    hqZipCode: o.hqZipCode || '',
    hqCountry: o.hqCountry || '',
    status: o.status || null,
  }
}

export const turnFormValuesIntoCreateOrganizationDto = (values: OrganizationFormSchema): CreateOrganizationDto => {
  const {
    hqPhoneNumber,
    status,
    title,
    websiteUrl,
    hqStreetAddressOne,
    hqStreetAddressTwo,
    hqCity,
    hqCountry,
    hqProvince,
    hqZipCode,
    description,
    notes,
  } = values
  return {
    title: title.trim(),
    websiteUrl: websiteUrl ? websiteUrl.trim() : null,
    hqStreetAddressOne: hqStreetAddressOne ? hqStreetAddressOne.trim() : null,
    hqStreetAddressTwo: hqStreetAddressTwo ? hqStreetAddressTwo.trim() : null,
    hqCity: hqCity ? hqCity.trim() : null,
    hqCountry: hqCountry ? hqCountry.trim() : null,
    hqProvince: hqProvince ? hqProvince.trim() : null,
    hqZipCode: hqZipCode ? hqZipCode.trim() : null,
    description: description ? description.trim() : null,
    notes: notes ? notes.trim() : null,
    status: status || null,
    hqPhoneNumber: formatPhoneNumberForUseInForm(hqPhoneNumber) || null,
  }
}

export const turnFormValuesIntoUpdateOrganizationDto = (values: OrganizationFormSchema): UpdateOrganizationDto => {
  const payload = turnFormValuesIntoCreateOrganizationDto(values)
  return {
    ...payload,
    orgId: values.orgId!,
  }
}
