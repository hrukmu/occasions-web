import axios, { AxiosError } from 'axios'
import { useMutation, UseMutationOptions, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  SerializedUser,
  User,
  CreateUserDto,
  DeleteUserDto,
  GetUsersDto,
  UsersWithCount,
  UpdateUserDto,
  AddOrgsToEntityDto,
  RemoveOrgFromEntityDto,
  InviteUserDto,
} from '@/types'
import { processApiError, processApiSuccess, wrapEachFieldIntoDoubleQuotes } from '@/utils'

const backendUrl = process.env.NEXT_PUBLIC_COSMIC_RAY_BACKEND_URL

export const getCurrentUser = async (): Promise<SerializedUser> => {
  const response = await axios.get<SerializedUser>(`${backendUrl}/api/v1/auth/whoami`, {
    withCredentials: true,
  })
  return response.data
}

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: getCurrentUser,
    staleTime: 10000, // 10 seconds
    meta: { errorMessage: 'Unable to fetch serialized user' },
  })
}

export const getCurrentUserFull = async () => {
  return axios.get(`${backendUrl}/api/v1/auth/current-user`, { withCredentials: true }).then((response) => response.data)
}
export const useCurrentUserFull = () => {
  const response = useQuery<User, AxiosError | Error>({
    queryKey: ['currentUserFull'],
    queryFn: getCurrentUserFull,
    staleTime: 10000,
    meta: { errorMessage: 'Unable to fetch currently logged in user' },
  })

  return response
}

// GET USER
export const getUser = async (userId: number) => {
  if (!userId) {
    throw new Error('the user ID was not provided')
  }
  return axios.get(`${backendUrl}/api/v1/users/${userId}`, { withCredentials: true }).then((response) => response.data)
}
export const useUser = (userId: number, enabled = true) => {
  const response = useQuery<User, AxiosError | Error>({
    queryKey: ['user', userId],
    queryFn: () => getUser(userId),
    enabled,
    meta: { errorMessage: 'Unable to fetch user' },
  })

  return response
}

// GET MANY USERS
export const getUsers = async (getUsersDto: GetUsersDto) => {
  const { orgIds } = getUsersDto
  if (!orgIds.length) {
    return { users: [], totalCount: 0 }
  }

  return axios
    .post(`${backendUrl}/api/v1/users/get`, getUsersDto, {
      withCredentials: true,
    })
    .then((response) => response.data)
}
export const useUsers = (attrs: GetUsersDto, enabled = true) => {
  const orgsToSort = attrs.orgIds ? [...attrs.orgIds] : []
  attrs.orgIds = orgsToSort.sort((a, b) => a - b)

  const formattedSortModel = wrapEachFieldIntoDoubleQuotes(attrs.sortModel)
  const formattedAttrs = { ...attrs, sortModel: formattedSortModel }

  const response = useQuery<UsersWithCount, AxiosError | Error>({
    queryKey: ['users', formattedAttrs],
    queryFn: () => getUsers(formattedAttrs),
    placeholderData: (previousData) => previousData,
    staleTime: 10000,
    enabled,
    meta: { errorMessage: 'Unable to fetch users' },
  })

  return response
}

// CREATE NEW USER
export const createNewUser = async (attrs: CreateUserDto) => {
  const response = await axios.post(`${backendUrl}/api/v1/users`, attrs, { withCredentials: true })
  return response.data
}

export const useCreateNewUser = (options?: UseMutationOptions<User, AxiosError | Error, CreateUserDto, unknown>) => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, CreateUserDto, unknown>({
    mutationFn: (a: CreateUserDto) => createNewUser(a),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['user'] })
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to create user', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// UPDATE USER
export const updateUser = (attrs: UpdateUserDto) => {
  const { userId, ...updateUserArgs } = attrs

  if (!userId) {
    throw new Error('the user ID was not provided')
  }
  return axios
    .patch(`${backendUrl}/api/v1/users/${userId}`, updateUserArgs, { withCredentials: true })
    .then((response) => response.data)
}
export const useUpdateUser = (options?: UseMutationOptions<User, AxiosError | Error, UpdateUserDto, unknown>) => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, UpdateUserDto, unknown>({
    mutationFn: (attrs: UpdateUserDto) => updateUser(attrs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['user'] })
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to update user', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// DELETE USER
export const deleteUser = (attrs: DeleteUserDto) => {
  if (!attrs.userId) {
    throw new Error('the user ID was not provided')
  }
  return axios.delete(`${backendUrl}/api/v1/users/${attrs.userId}`, { withCredentials: true }).then((response) => response.data)
}
export const useDeleteUser = (options?: UseMutationOptions<User, AxiosError | Error, DeleteUserDto, unknown>) => {
  const queryClient = useQueryClient()

  return useMutation<User, AxiosError | Error, DeleteUserDto, unknown>({
    mutationFn: (attrs: DeleteUserDto) => deleteUser(attrs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      processApiSuccess('Removed user')
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to delete user', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// REMOVE ORG FROM USER
export const removeOrgFromUser = (attrs: RemoveOrgFromEntityDto) => {
  const { id: userId, orgId } = attrs
  if (!userId) {
    throw new Error('the user ID was not provided')
  }
  if (!orgId) {
    throw new Error('the organization ID was not provided')
  }
  return axios
    .post(`${backendUrl}/api/v1/users/${userId}/remove-org`, { orgId }, { withCredentials: true })
    .then((response) => response.data)
}
export const useRemoveOrgFromUser = (options?: UseMutationOptions<User, AxiosError | Error, RemoveOrgFromEntityDto, unknown>) => {
  const queryClient = useQueryClient()

  return useMutation<User, AxiosError | Error, RemoveOrgFromEntityDto, unknown>({
    mutationFn: (attrs: RemoveOrgFromEntityDto) => removeOrgFromUser(attrs),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['user'] })
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to remove organization from user', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// ADD ORGS TO USER
export const addOrgsToUser = (attrs: AddOrgsToEntityDto) => {
  const { id: userId, orgIds } = attrs
  if (!userId) {
    throw new Error('the user ID was not provided')
  }
  if (!orgIds?.length) {
    throw new Error('no organization IDs provided')
  }
  return axios
    .post(`${backendUrl}/api/v1/users/${userId}/add-orgs`, { orgIds }, { withCredentials: true })
    .then((response) => response.data)
}
export const useAddOrgsToUser = (options?: UseMutationOptions<User, AxiosError | Error, AddOrgsToEntityDto, unknown>) => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, AddOrgsToEntityDto, unknown>({
    mutationFn: (attrs) => addOrgsToUser(attrs),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['user'] })
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
      queryClient.invalidateQueries({ queryKey: ['currentUserFull'] })
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to add organizations to user', error)
      options?.onError?.(error, variables, context)
    },
  })
}

// INVITE USER
export const inviteUser = async (attrs: InviteUserDto) => {
  const response = await axios.post(`${backendUrl}/api/v1/users/invite`, attrs, { withCredentials: true })
  return response.data
}

export const useInviteUser = (options?: UseMutationOptions<User, AxiosError | Error, InviteUserDto, unknown>) => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, InviteUserDto, unknown>({
    mutationFn: (a: InviteUserDto) => inviteUser(a),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      processApiSuccess('User invited successfully')
      options?.onSuccess?.(...args)
    },
    onError: (error, variables, context) => {
      processApiError('Unable to invite user', error)
      options?.onError?.(error, variables, context)
    },
  })
}
