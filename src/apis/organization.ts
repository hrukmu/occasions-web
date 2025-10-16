import axios, { AxiosError } from 'axios'
import { useMutation, UseMutationOptions, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  CreateOrganizationDto,
  DeleteOrganizationDto,
  GetOrganizationsDto,
  Organization,
  OrganizationsWithCount,
  UpdateOrganizationDto,
} from '@/types'
import { processApiError, processApiSuccess, wrapEachFieldIntoDoubleQuotes } from '@/utils'
import { useSignout } from './auth'

const backendUrl = process.env.NEXT_PUBLIC_COSMIC_RAY_BACKEND_URL

// GET ORG
export const getOrganization = async (orgId: number) => {
  if (!orgId) {
    throw new Error('the organization ID was not provided')
  }
  return axios.get(`${backendUrl}/api/v1/organizations/${orgId}`, { withCredentials: true }).then((response) => response.data)
}
export const useOrganization = (orgId: number, enabled = true) => {
  const response = useQuery<Organization, AxiosError | Error>({
    queryKey: ['organization', orgId],
    queryFn: () => getOrganization(orgId),
    enabled,
    meta: { errorMessage: 'Unable to fetch organization' },
  })

  return response
}

// GET MANY ORGS
export const getOrganizations = async (getOrganizationDto: GetOrganizationsDto) => {
  const { orgIds } = getOrganizationDto
  if (!orgIds.length) {
    return { organizations: [], totalCount: 0 }
  }

  return axios
    .post(`${backendUrl}/api/v1/organizations/get`, getOrganizationDto, {
      withCredentials: true,
    })
    .then((response) => response.data)
}
export const useOrganizations = (attrs: GetOrganizationsDto, enabled = true) => {
  const orgsToSort = attrs.orgIds ? [...attrs.orgIds] : [] // sort orgIds so react query does not make two requests
  attrs.orgIds = orgsToSort.sort((a, b) => a - b)

  const formattedSortModel = wrapEachFieldIntoDoubleQuotes(attrs.sortModel)
  const formattedAttrs = { ...attrs, sortModel: formattedSortModel }

  const response = useQuery<OrganizationsWithCount, AxiosError | Error>({
    queryKey: ['organizations', formattedAttrs],
    queryFn: () => getOrganizations(formattedAttrs),
    placeholderData: (previousData) => previousData,
    staleTime: 10000,
    enabled,
    meta: { errorMessage: 'Unable to fetch organizations' },
  })

  return response
}

// CREATE NEW ORG
export const createNewOrganization = async (attrs: CreateOrganizationDto) => {
  const response = await axios.post(`${backendUrl}/api/v1/organizations`, attrs, { withCredentials: true })
  return response.data
}

export const useCreateNewOrganization = (
  options?: UseMutationOptions<Organization, AxiosError | Error, CreateOrganizationDto, unknown>
) => {
  const queryClient = useQueryClient()
  return useMutation<Organization, AxiosError | Error, CreateOrganizationDto, unknown>({
    mutationFn: (a: CreateOrganizationDto) => createNewOrganization(a),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['organization'] })
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to create organization', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// UPDATE ORG
export const updateOrganization = (attrs: UpdateOrganizationDto) => {
  const { orgId, ...updateOrgArgs } = attrs

  if (!orgId) {
    throw new Error('the organization ID was not provided')
  }
  return axios
    .patch(`${backendUrl}/api/v1/organizations/${orgId}`, updateOrgArgs, { withCredentials: true })
    .then((response) => response.data)
}
export const useUpdateOrganization = (
  options?: UseMutationOptions<Organization, AxiosError | Error, UpdateOrganizationDto, unknown>
) => {
  const queryClient = useQueryClient()
  return useMutation<Organization, AxiosError | Error, UpdateOrganizationDto, unknown>({
    mutationFn: (attrs: UpdateOrganizationDto) => updateOrganization(attrs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['organization'] })
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to update organization', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// DELETE ORG
export const deleteOrganization = (attrs: DeleteOrganizationDto) => {
  if (!attrs.orgId) {
    throw new Error('the organization ID was not provided')
  }
  return axios
    .delete(`${backendUrl}/api/v1/organizations/${attrs.orgId}`, { withCredentials: true })
    .then((response) => response.data)
}
export const useDeleteOrganization = (
  options?: UseMutationOptions<Organization, AxiosError | Error, DeleteOrganizationDto, unknown>
) => {
  const queryClient = useQueryClient()
  const { mutate: handleLogout } = useSignout()

  return useMutation<Organization, AxiosError | Error, DeleteOrganizationDto, unknown>({
    mutationFn: (attrs: DeleteOrganizationDto) => deleteOrganization(attrs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
      processApiSuccess('Removed organization')
      options?.onSuccess?.(...args)
      // the user will be logged out after the organization is successfully removed.
      handleLogout()
    },
    onError: (error, variables, context) => {
      processApiError('Unable to delete organization', error)
      options?.onError?.(error, variables, context)
    },
  })
}
