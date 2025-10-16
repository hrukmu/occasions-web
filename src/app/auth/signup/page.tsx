'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { Box, Typography, Stack, useTheme, FormControlLabel, Checkbox, IconButton, InputAdornment } from '@mui/material'
import {
  PersonAddOutlined as PersonAdd,
  EmailOutlined as Email,
  VisibilityOutlined as Visibility,
  VisibilityOffOutlined as VisibilityOff,
  LockOutlined as Lock,
  AccountCircleOutlined as AccountCircle,
} from '@mui/icons-material'
import Link from 'next/link'

import { AuthLayout, AuthCard, AuthHeader, AuthTextField, AuthSubmitButton, AuthGoogleButton } from '@/components/auth'
import { useSignUpWithEmailAndPassword } from '@/apis'
import { APP_NAME } from '@/utils/env'
import { TogetherGreaterIcon } from '@/components/icons/TogetherGreaterIcon'

// Sign up schema
const signUpSchema = z
  .object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    displayName: z.string().min(1, 'Display name is required'),
    acceptTerms: z.boolean(),
  })
  .refine((data) => data.acceptTerms, {
    message: 'You must accept the terms and conditions',
    path: ['acceptTerms'],
  })

type SignUpFormData = z.infer<typeof signUpSchema>

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false)
  const theme = useTheme()
  const router = useRouter()
  const { mutate: handleSignUp, isPending, isSuccess } = useSignUpWithEmailAndPassword()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  })

  useEffect(() => {
    if (!isPending && isSuccess) {
      // On success, redirect to login page
      router.push('/auth/login')
    }
  }, [isPending, isSuccess, router])

  const onSubmit = (data: SignUpFormData) => {
    handleSignUp({
      displayName: data.displayName,
      firstName: data.firstName,
      lastName: data.lastName,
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
            <AuthHeader title={`Join ${APP_NAME}`} subtitle='Modern Fun With a Hint of AI. Start for FREE!' />
          </Stack>
        }
        footer={
          <Stack direction='row' justifyContent='center' alignItems='center' spacing={1}>
            <Typography variant='body2' color='text.secondary'>
              Already have an account?
            </Typography>
            <Link href='/auth/login' style={{ textDecoration: 'none' }}>
              <Typography variant='body2' color='primary'>
                Sign in
              </Typography>
            </Link>
          </Stack>
        }
      >
        <Stack spacing={3}>
          <Box component='form' onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
            <Stack spacing={3}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <AuthTextField
                  fullWidth
                  label='First Name'
                  {...register('firstName')}
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <PersonAdd color='action' />
                      </InputAdornment>
                    ),
                  }}
                />

                <AuthTextField
                  fullWidth
                  label='Last Name'
                  {...register('lastName')}
                  error={!!errors.lastName}
                  helperText={errors.lastName?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position='start'>
                        <PersonAdd color='action' />
                      </InputAdornment>
                    ),
                  }}
                />
              </Stack>

              <AuthTextField
                fullWidth
                label='Display Name'
                {...register('displayName')}
                error={!!errors.displayName}
                helperText={errors.displayName?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <AccountCircle color='action' />
                    </InputAdornment>
                  ),
                }}
              />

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

              <FormControlLabel
                control={<Checkbox {...register('acceptTerms')} color='primary' />}
                label={
                  <Typography variant='body2' color='text.secondary'>
                    I accept the{' '}
                    <Link href='/terms' style={{ color: theme.palette.primary.main }}>
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href='/privacy' style={{ color: theme.palette.primary.main }}>
                      Privacy Policy
                    </Link>
                  </Typography>
                }
                sx={{ alignSelf: 'flex-start' }}
              />
              {errors.acceptTerms ? (
                <Typography variant='caption' color='error' sx={{ mt: -2 }}>
                  {errors.acceptTerms.message}
                </Typography>
              ) : null}

              <AuthSubmitButton type='submit' fullWidth disabled={isPending}>
                {isPending ? 'Creating Account...' : 'Create Account'}
              </AuthSubmitButton>

              <AuthGoogleButton />
            </Stack>
          </Box>
        </Stack>
      </AuthCard>
    </AuthLayout>
  )
}
