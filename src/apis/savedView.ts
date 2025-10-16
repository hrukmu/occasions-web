import { CreateSavedViewDto, DeleteSavedViewDto, UpdateSavedViewDto, User } from '@/types'
import { processApiError } from '@/utils'
import { useMutation, UseMutationOptions, UseMutationResult, useQueryClient } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'

const backendUrl = process.env.NEXT_PUBLIC_COSMIC_RAY_BACKEND_URL

// CREATE SAVED VIEW
export const createNewSavedView = async (options: CreateSavedViewDto) => {
  const { userId, ...attrs } = options
  const response = await axios.post(`${backendUrl}/api/v1/users/${userId}/savedViews`, attrs, { withCredentials: true })
  return response.data
}

export const useCreateSavedView = (options?: UseMutationOptions<User, AxiosError | Error, CreateSavedViewDto, unknown>) => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, CreateSavedViewDto, unknown>({
    mutationFn: (a: CreateSavedViewDto) => createNewSavedView(a),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to create saved view', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// UPDATE SAVED VIEW
export const updateSavedView = (options: UpdateSavedViewDto) => {
  const { userId, ...attrs } = options
  return axios
    .patch(`${backendUrl}/api/v1/users/${userId}/savedViews`, attrs, { withCredentials: true })
    .then((response) => response.data)
}
export const useUpdateSavedView = (
  options?: UseMutationOptions<User, AxiosError | Error, UpdateSavedViewDto, unknown>
): UseMutationResult<User, AxiosError | Error, UpdateSavedViewDto, unknown> => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, UpdateSavedViewDto, unknown>({
    mutationFn: (attrs: UpdateSavedViewDto) => updateSavedView(attrs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to update saved view', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// DELETE SAVED VIEW
export const deleteSavedView = (attrs: DeleteSavedViewDto) => {
  const params = { title: attrs.title, datagridId: attrs.datagridId }
  return axios
    .delete(`${backendUrl}/api/v1/users/${attrs.userId}/savedViews`, { withCredentials: true, params })
    .then((response) => response.data)
}
export const useDeleteSavedView = (options?: UseMutationOptions<User, AxiosError | Error, DeleteSavedViewDto, unknown>) => {
  const queryClient = useQueryClient()

  return useMutation<User, AxiosError | Error, DeleteSavedViewDto, unknown>({
    mutationFn: (attrs: DeleteSavedViewDto) => deleteSavedView(attrs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to delete saved view', error)
      options?.onError?.(error, variables, context)
    },
  })
}
