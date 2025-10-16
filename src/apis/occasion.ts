import { AxiosError } from 'axios'
import axios from 'axios'
import { UseMutationOptions, UseQueryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Occasion,
  OccasionsWithCount,
  CreateOccasionDto,
  UpdateOccasionDto,
  DeleteOccasionModalValues,
  UpdateAttendanceDto,
  OccasionFilters,
} from '@/types/occasion'
import { processApiError, processApiSuccess } from '@/utils'

const backendUrl = process.env.NEXT_PUBLIC_COSMIC_RAY_BACKEND_URL

// GET SINGLE OCCASION
export const getOccasion = async (occasionId: number): Promise<Occasion> => {
  const response = await axios.get(`${backendUrl}/api/v1/occasions/${occasionId}`, { withCredentials: true })
  return response.data
}

export const useOccasion = (
  occasionId: number,
  options?: Omit<UseQueryOptions<Occasion, AxiosError>, 'queryKey' | 'queryFn'>
) => {
  return useQuery<Occasion, AxiosError>({
    queryKey: ['occasion', occasionId],
    queryFn: () => getOccasion(occasionId),
    staleTime: 10000,
    enabled: !!occasionId,
    meta: {
      errorMessage: 'Failed to fetch occasion',
    },
    ...options,
  })
}

// GET ALL OCCASIONS
export const getOccasions = async (filters?: OccasionFilters): Promise<OccasionsWithCount> => {
  const response = await axios.post(`${backendUrl}/api/v1/occasions/query`, filters || {}, { withCredentials: true })
  return response.data
}

export const useOccasions = (
  filters?: OccasionFilters,
  options?: Omit<UseQueryOptions<OccasionsWithCount, AxiosError>, 'queryKey' | 'queryFn'>
) => {
  return useQuery<OccasionsWithCount, AxiosError>({
    queryKey: ['occasions', filters],
    queryFn: () => getOccasions(filters),
    staleTime: 10000,
    meta: {
      errorMessage: 'Failed to fetch occasions',
    },
    ...options,
  })
}

// CREATE OCCASION
export const createNewOccasion = async (attrs: CreateOccasionDto): Promise<Occasion> => {
  const response = await axios.post(`${backendUrl}/api/v1/occasions`, attrs, { withCredentials: true })
  return response.data
}

export const useCreateNewOccasion = (options?: UseMutationOptions<Occasion, AxiosError | Error, CreateOccasionDto, unknown>) => {
  const queryClient = useQueryClient()
  return useMutation<Occasion, AxiosError | Error, CreateOccasionDto, unknown>({
    mutationFn: (attrs: CreateOccasionDto) => createNewOccasion(attrs),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['occasion'] })
      queryClient.invalidateQueries({ queryKey: ['occasions'] })
      processApiSuccess('Occasion created successfully')
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to create occasion', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// UPDATE OCCASION
export const updateOccasion = async (attrs: UpdateOccasionDto): Promise<Occasion> => {
  const { occasionId, ...updateArgs } = attrs

  if (!occasionId) {
    throw new Error('the occasion ID was not provided')
  }

  const response = await axios.patch(`${backendUrl}/api/v1/occasions/${occasionId}`, updateArgs, { withCredentials: true })
  return response.data
}

export const useUpdateOccasion = (options?: UseMutationOptions<Occasion, AxiosError | Error, UpdateOccasionDto, unknown>) => {
  const queryClient = useQueryClient()
  return useMutation<Occasion, AxiosError | Error, UpdateOccasionDto, unknown>({
    mutationFn: (attrs: UpdateOccasionDto) => updateOccasion(attrs),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['occasion'] })
      queryClient.invalidateQueries({ queryKey: ['occasions'] })
      processApiSuccess('Occasion updated successfully')
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to update occasion', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// DELETE OCCASION
export const deleteOccasion = async (attrs: DeleteOccasionModalValues): Promise<void> => {
  if (!attrs.occasionId) {
    throw new Error('the occasion ID was not provided')
  }
  const response = await axios.delete(`${backendUrl}/api/v1/occasions/${attrs.occasionId}`, { withCredentials: true })
  return response.data
}

export const useDeleteOccasion = (options?: UseMutationOptions<void, AxiosError | Error, DeleteOccasionModalValues, unknown>) => {
  const queryClient = useQueryClient()

  return useMutation<void, AxiosError | Error, DeleteOccasionModalValues, unknown>({
    mutationFn: (attrs: DeleteOccasionModalValues) => deleteOccasion(attrs),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['occasions'] })
      processApiSuccess('Occasion deleted successfully')
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to delete occasion', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// UPDATE ATTENDANCE STATUS
export const updateAttendance = async (attrs: UpdateAttendanceDto): Promise<Occasion> => {
  const { occasionId, status } = attrs

  if (!occasionId) {
    throw new Error('the occasion ID was not provided')
  }

  const response = await axios.post(
    `${backendUrl}/api/v1/occasions/${occasionId}/attendance`,
    { status },
    { withCredentials: true }
  )
  return response.data
}

export const useUpdateAttendance = (options?: UseMutationOptions<Occasion, AxiosError | Error, UpdateAttendanceDto, unknown>) => {
  const queryClient = useQueryClient()

  return useMutation<Occasion, AxiosError | Error, UpdateAttendanceDto, unknown>({
    mutationFn: (attrs: UpdateAttendanceDto) => updateAttendance(attrs),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['occasion'] })
      queryClient.invalidateQueries({ queryKey: ['occasions'] })
      processApiSuccess('Attendance updated successfully')
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to update attendance', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// INVITE USER TO OCCASION
export const inviteUserToOccasion = async (occasionId: number, userId: number): Promise<Occasion> => {
  if (!occasionId) {
    throw new Error('the occasion ID was not provided')
  }
  if (!userId) {
    throw new Error('the user ID was not provided')
  }

  const response = await axios.post(`${backendUrl}/api/v1/occasions/${occasionId}/invite`, { userId }, { withCredentials: true })
  return response.data
}

export const useInviteUserToOccasion = (
  options?: UseMutationOptions<Occasion, AxiosError | Error, { occasionId: number; userId: number }, unknown>
) => {
  const queryClient = useQueryClient()

  return useMutation<Occasion, AxiosError | Error, { occasionId: number; userId: number }, unknown>({
    mutationFn: ({ occasionId, userId }) => inviteUserToOccasion(occasionId, userId),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['occasion'] })
      queryClient.invalidateQueries({ queryKey: ['occasions'] })
      processApiSuccess('User invited successfully')
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to invite user', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// REMOVE ATTENDEE FROM OCCASION
export const removeAttendeeFromOccasion = async (occasionId: number, userId: number): Promise<Occasion> => {
  if (!occasionId) {
    throw new Error('the occasion ID was not provided')
  }
  if (!userId) {
    throw new Error('the user ID was not provided')
  }

  const response = await axios.delete(`${backendUrl}/api/v1/occasions/${occasionId}/attendees/${userId}`, {
    withCredentials: true,
  })
  return response.data
}

export const useRemoveAttendeeFromOccasion = (
  options?: UseMutationOptions<Occasion, AxiosError | Error, { occasionId: number; userId: number }, unknown>
) => {
  const queryClient = useQueryClient()

  return useMutation<Occasion, AxiosError | Error, { occasionId: number; userId: number }, unknown>({
    mutationFn: ({ occasionId, userId }) => removeAttendeeFromOccasion(occasionId, userId),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['occasion'] })
      queryClient.invalidateQueries({ queryKey: ['occasions'] })
      processApiSuccess('Attendee removed successfully')
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to remove attendee', error)
      options?.onError?.(error, variables, context)
    },
  })
}
