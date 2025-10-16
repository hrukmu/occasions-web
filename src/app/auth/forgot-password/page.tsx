'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Box, Button, Typography, Stack, InputAdornment } from '@mui/material'
import { ArrowBackOutlined as ArrowBack, EmailOutlined as Email } from '@mui/icons-material'
import Link from 'next/link'
import { useState, useEffect } from 'react'

import { AuthLayout, AuthCard, AuthHeader, AuthTextField, AuthSubmitButton } from '@/components/auth'
import { useForgotPassword } from '@/apis'
import { TogetherGreaterIcon } from '@/components/icons/TogetherGreaterIcon'

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>

export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { mutate: handleSubmitForm, isPending, isSuccess } = useForgotPassword()

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const email = watch('email')

  useEffect(() => {
    if (!isPending && isSuccess) {
      setIsSubmitted(true)
    }
  }, [isPending, isSuccess])

  const onSubmit = (data: ForgotPasswordFormData) => {
    handleSubmitForm({
      email: data.email,
    })
  }

  if (isSubmitted) {
    return (
      <AuthLayout>
        <AuthCard
          padding={{ xs: 4, sm: 6 }}
          header={
            <Stack spacing={2} alignItems='center' sx={{ width: '100%' }}>
              <TogetherGreaterIcon sx={{ fontSize: 56, mb: 2 }} />
              <AuthHeader title='Check Your Email' subtitle="We've sent a password reset link to" />
            </Stack>
          }
          footer={
            <Stack direction='row' justifyContent='center' alignItems='center' spacing={1}>
              <Typography variant='body2' color='text.secondary'>
                Didn't receive an email?
              </Typography>
              <Button variant='text' onClick={() => setIsSubmitted(false)} sx={{ textDecoration: 'underline' }}>
                Try again
              </Button>
            </Stack>
          }
        >
          <Stack spacing={3} alignItems='center'>
            <Typography variant='body1' color='primary' fontWeight='bold'>
              {email}
            </Typography>
            <Typography variant='body2' color='text.secondary' textAlign='center'>
              Click the link in the email to reset your password
            </Typography>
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

  return (
    <AuthLayout>
      <AuthCard
        padding={{ xs: 4, sm: 6 }}
        header={
          <Stack spacing={2} alignItems='center' sx={{ width: '100%' }}>
            <TogetherGreaterIcon sx={{ fontSize: 56, mb: 2 }} />
            <AuthHeader title='Forgot Password?' subtitle="We'll send you a reset link if the email is registered" />
          </Stack>
        }
        footer={
          <Stack direction='row' justifyContent='center' alignItems='center' spacing={1}>
            <Typography variant='body2' color='text.secondary'>
              Don't have an account?
            </Typography>
            <Button
              component={Link}
              href='/auth/signup'
              variant='text'
              sx={{ textTransform: 'none', fontWeight: 500, minWidth: 0, p: 0 }}
            >
              Sign Up
            </Button>
          </Stack>
        }
      >
        <Stack spacing={3} alignItems='center'>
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

              <AuthSubmitButton type='submit' fullWidth disabled={isPending}>
                {isPending ? 'Sending...' : 'Send Reset Link'}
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
