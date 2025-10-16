'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { Box, Typography, Stack, IconButton, InputAdornment } from '@mui/material'
import {
  LockOutlined as Lock,
  EmailOutlined as Email,
  VisibilityOutlined as Visibility,
  VisibilityOffOutlined as VisibilityOff,
} from '@mui/icons-material'
import Link from 'next/link'
import { useSetAtom } from 'jotai'

import { AuthLayout, AuthCard, AuthHeader, AuthTextField, AuthSubmitButton, AuthGoogleButton } from '@/components/auth'
import { useSignInWithEmailAndPassword } from '@/apis'
import { authCodeVerificationStateAtom } from '@/state'
import { APP_NAME } from '@/utils/env'
import { TogetherGreaterIcon } from '@/components/icons/TogetherGreaterIcon'

// Sign in schema
const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

type SignInFormData = z.infer<typeof signInSchema>

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const setAuthState = useSetAtom(authCodeVerificationStateAtom)
  const { mutate: handleSignIn, isPending } = useSignInWithEmailAndPassword({
    onSuccess: () => {
      // On success, redirect to verification code page
      // Store email and password in jotai state for verification
      setAuthState({ email: email || '', password: password || '' })
      router.push('/auth/login/code')
    },
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  })

  const email = watch('email')
  const password = watch('password')

  const onSubmit = (data: SignInFormData) => {
    handleSignIn({
      email: data.email,
      password: data.password,
    })
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <AuthLayout>
      <AuthCard
        header={
          <Stack spacing={2} alignItems='center'>
            <TogetherGreaterIcon sx={{ fontSize: 56, mb: 2 }} />
            <AuthHeader title={`Welcome to ${APP_NAME}`} subtitle='Modern Fun With a Hint of AI' />
          </Stack>
        }
        footer={
          <Stack direction='row' justifyContent='space-between' alignItems='center'>
            <Link href='/auth/forgot-password' style={{ textDecoration: 'none' }}>
              <Typography variant='body2' color='primary'>
                Forgot password?
              </Typography>
            </Link>
            <Link href='/auth/signup' style={{ textDecoration: 'none' }}>
              <Typography variant='body2' color='primary'>
                Create account
              </Typography>
            </Link>
          </Stack>
        }
      >
        <Stack spacing={3}>
          <Box component='form' onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
            <Stack spacing={3}>
              <AuthTextField
                fullWidth
                type='email'
                label='Email Address'
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <Email color='action' />
                    </InputAdornment>
                  ),
                }}
              />

              <AuthTextField
                fullWidth
                type={showPassword ? 'text' : 'password'}
                label='Password'
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <Lock color='action' />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton onClick={togglePasswordVisibility} edge='end'>
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <AuthSubmitButton type='submit' fullWidth disabled={isPending}>
                {isPending ? 'Signing In...' : 'Sign In'}
              </AuthSubmitButton>

              <AuthGoogleButton />
            </Stack>
          </Box>
        </Stack>
      </AuthCard>
    </AuthLayout>
  )
}
