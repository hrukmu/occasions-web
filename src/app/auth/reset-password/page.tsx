'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Box, Button, Typography, Stack, InputAdornment, IconButton } from '@mui/material'
import {
  ArrowBackOutlined as ArrowBack,
  LockOutlined as Lock,
  VisibilityOutlined as Visibility,
  VisibilityOffOutlined as VisibilityOff,
} from '@mui/icons-material'
import Link from 'next/link'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

import { AuthLayout, AuthCard, AuthHeader, AuthTextField, AuthSubmitButton } from '@/components/auth'
import { useResetPassword } from '@/apis'
import { TogetherGreaterIcon } from '@/components/icons/TogetherGreaterIcon'

// Reset password schema
const resetPasswordSchema = z
  .object({
    newPassword: z.string().min(6, 'Password must be at least 6 characters'),
    newPasswordConfirmation: z.string(),
  })
  .refine((data) => data.newPassword === data.newPasswordConfirmation, {
    message: "Passwords don't match",
    path: ['newPasswordConfirmation'],
  })

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>

function ResetPasswordPageContent() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [token, setToken] = useState<string>('')
  const searchParams = useSearchParams()
  const router = useRouter()
  const { mutate: handleResetPassword, isPending } = useResetPassword({
    onSuccess: () => {
      router.push('/auth/login')
    },
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  })

  useEffect(() => {
    const tokenParam = searchParams.get('token')
    if (tokenParam) {
      setToken(tokenParam)
      // Remove token from URL after storing it locally
      router.replace('/auth/reset-password')
    } else if (!tokenParam && !token) {
      router.push('/auth/forgot-password')
    }
  }, [searchParams, router, token])

  const onSubmit = (data: ResetPasswordFormData) => {
    if (!token) {
      return
    }

    handleResetPassword({
      token,
      newPassword: data.newPassword,
      newPasswordConfirmation: data.newPasswordConfirmation,
    })
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword)
  }

  if (!token) {
    return null // Will redirect in useEffect
  }

  return (
    <AuthLayout>
      <AuthCard
        padding={{ xs: 4, sm: 6 }}
        header={
          <Stack spacing={2} alignItems='center' sx={{ width: '100%' }}>
            <TogetherGreaterIcon sx={{ fontSize: 56, mb: 2 }} />
            <AuthHeader title='Reset Password' subtitle='Enter your new password below' />
          </Stack>
        }
        footer={
          <Stack direction='row' justifyContent='center' alignItems='center'>
            <Link href='/auth/signup' style={{ textDecoration: 'none' }}>
              <Typography variant='body2' color='primary'>
                Don't have an account? Sign up
              </Typography>
            </Link>
          </Stack>
        }
      >
        <Stack spacing={3} alignItems='center'>
          <Box component='form' onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
            <Stack spacing={3}>
              <AuthTextField
                fullWidth
                type={showPassword ? 'text' : 'password'}
                label='New Password'
                {...register('newPassword')}
                error={!!errors.newPassword}
                helperText={errors.newPassword?.message}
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

              <AuthTextField
                fullWidth
                type={showConfirmPassword ? 'text' : 'password'}
                label='Confirm New Password'
                {...register('newPasswordConfirmation')}
                error={!!errors.newPasswordConfirmation}
                helperText={errors.newPasswordConfirmation?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <Lock color='action' />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton onClick={toggleConfirmPasswordVisibility} edge='end'>
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <AuthSubmitButton type='submit' fullWidth disabled={isPending}>
                {isPending ? 'Resetting...' : 'Reset Password'}
              </AuthSubmitButton>
            </Stack>
          </Box>
          <Button
            component={Link}
            href='/auth/login'
            startIcon={<ArrowBack />}
            variant='text'
            sx={{ textTransform: 'none', fontWeight: 500 }}
          >
            Back To Sign In
          </Button>
        </Stack>
      </AuthCard>
    </AuthLayout>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPasswordPageContent />
    </Suspense>
  )
}
