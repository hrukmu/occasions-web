import { useMutation, UseMutationOptions, useQueryClient } from '@tanstack/react-query'
import axios, { AxiosError } from 'axios'

import {
  CreateFirstUserDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  SignInUserWithEmailDto,
  User,
  VerificationCodeDto,
} from '@/types'
import { getSerializedUserFromUser, processApiError } from '@/utils'

const backendUrl = process.env.NEXT_PUBLIC_COSMIC_RAY_BACKEND_URL

export const handleSignUpWithEmailAndPassword = async (signUpArgs: CreateFirstUserDto) => {
  const response = await axios.post(`${backendUrl}/api/v1/auth/signup/email`, signUpArgs, { withCredentials: true })
  return response.data
}
export const useSignUpWithEmailAndPassword = () => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, CreateFirstUserDto, () => void>({
    mutationFn: (signUpArgs: CreateFirstUserDto) => handleSignUpWithEmailAndPassword(signUpArgs),
    onSuccess: (user) => {
      queryClient.setQueryData(['currentUser'], () => getSerializedUserFromUser(user))
      queryClient.setQueryData(['currentUserFull'], () => user)
    },
    onError: (err) => processApiError('Unable to sign up', err),
  })
}

export const handleSignInWithEmailAndPassword = (signInArgs: SignInUserWithEmailDto) => {
  return axios
    .post(`${backendUrl}/api/v1/auth/signin/email`, signInArgs, { withCredentials: true })
    .then((response) => response.data)
}

export const handleForgotPassword = (forgotPasswordArgs: ForgotPasswordDto) => {
  return axios
    .post(`${backendUrl}/api/v1/auth/password/forgot`, forgotPasswordArgs, { withCredentials: true })
    .then((response) => response.data)
}

export const handleVerificationCode = (verificationCodeArgs: VerificationCodeDto) => {
  return axios
    .post(`${backendUrl}/api/v1/auth/verification`, verificationCodeArgs, { withCredentials: true })
    .then((response) => response.data)
}

export const handleResendVerificationCode = () => {
  return axios
    .post(`${backendUrl}/api/v1/auth/resend/authCode`, null, { withCredentials: true })
    .then((response) => response.data)
}

export const handleResetPassword = (resetPasswordArgs: ResetPasswordDto) => {
  return axios
    .post(`${backendUrl}/api/v1/auth/password/reset`, resetPasswordArgs, { withCredentials: true })
    .then((response) => response.data)
}

export const useSignInWithEmailAndPassword = (
  options?: UseMutationOptions<User, AxiosError | Error, SignInUserWithEmailDto, () => void>
) => {
  return useMutation<User, AxiosError | Error, SignInUserWithEmailDto, () => void>({
    mutationFn: (signInArgs: SignInUserWithEmailDto) => handleSignInWithEmailAndPassword(signInArgs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      options?.onSuccess?.(...args)
    },
    onError: (err) => processApiError('Unable to sign in', err),
  })
}

export const useVerification = (options?: UseMutationOptions<User, AxiosError | Error, VerificationCodeDto, () => void>) => {
  const queryClient = useQueryClient()

  return useMutation<User, AxiosError | Error, VerificationCodeDto, () => void>({
    mutationFn: (verificationCodeArgs: VerificationCodeDto) => handleVerificationCode(verificationCodeArgs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      const user = args[0]
      queryClient.setQueryData(['currentUser'], () => getSerializedUserFromUser(user))
      queryClient.setQueryData(['currentUserFull'], () => user)
      options?.onSuccess?.(...args)
    },
    onError: (err) => processApiError('Unable to verify user', err),
  })
}

export const useResetPassword = (options?: UseMutationOptions<User, AxiosError | Error, ResetPasswordDto, () => void>) => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, ResetPasswordDto, () => void>({
    mutationFn: (resetPasswordArgs: ResetPasswordDto) => handleResetPassword(resetPasswordArgs),
    ...options, // Spread first! any other options (e.g., onSettled, retry, retryDelay, etc.)
    onSuccess: (...args) => {
      const user = args[0]
      queryClient.setQueryData(['currentUser'], () => getSerializedUserFromUser(user))
      queryClient.setQueryData(['currentUserFull'], () => user)
      options?.onSuccess?.(...args)
    },
    onError: (err) => processApiError('Unable to reset password', err),
  })
}

export const useForgotPassword = () => {
  const queryClient = useQueryClient()
  return useMutation<User, AxiosError | Error, ForgotPasswordDto, () => void>({
    mutationFn: (forgotPasswordArgs: ForgotPasswordDto) => handleForgotPassword(forgotPasswordArgs),
    onSuccess: (user) => {
      queryClient.setQueryData(['currentUser'], () => getSerializedUserFromUser(user))
      queryClient.setQueryData(['currentUserFull'], () => user)
    },
    onError: (err) => processApiError('Unable to send email', err),
  })
}

export const handleLogoutUser = async () => {
  const response = await axios.post(`${backendUrl}/api/v1/auth/signout`, null, { withCredentials: true })
  return response.data
}
export const useSignout = () => {
  return useMutation<{ status: string }, AxiosError | Error>({
    mutationFn: () => handleLogoutUser(),
    onSuccess: () => {
      window.location.reload() // using browser native features instead of next router to get a full page refresh to pick up any new deployments
    },
    onError: (err) => processApiError('Unable to logout', err),
  })
}

export const handleGoogleSignIn = () => {
  // Redirect to Google OAuth endpoint provided by backend
  const baseUrl = backendUrl || ''
  window.location.href = `${baseUrl}/api/v1/auth/google`
}
