'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { Box, Button, Stack } from '@mui/material'
import { ArrowBackOutlined as ArrowBack } from '@mui/icons-material'
import Link from 'next/link'
import { useAtomValue, useSetAtom } from 'jotai'

import { AuthLayout, AuthCard, AuthHeader, AuthTextField, AuthSubmitButton } from '@/components/auth'
import { useVerification } from '@/apis'
import { authCodeVerificationStateAtom } from '@/state'
import { TogetherGreaterIcon } from '@/components/icons/TogetherGreaterIcon'

const verificationCodeSchema = z.object({
  code: z.string().min(1, 'Verification code is required'),
})

type VerificationCodeFormData = z.infer<typeof verificationCodeSchema>

export default function CodeVerificationPage() {
  const router = useRouter()
  const setAuthState = useSetAtom(authCodeVerificationStateAtom)
  const { mutate: handleVerifyCode, isPending } = useVerification({
    onSuccess: () => {
      setAuthState({ email: email || '', password: password || '' })
      router.push('/occasions')
    },
  })
  const { email, password } = useAtomValue(authCodeVerificationStateAtom)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerificationCodeFormData>({
    resolver: zodResolver(verificationCodeSchema),
  })

  const onSubmit = (data: VerificationCodeFormData) => {
    if (!email || !password) {
      return
    }

    handleVerifyCode({
      email,
      password,
      authCode: data.code,
    })
  }

  return (
    <AuthLayout>
      <AuthCard
        header={
          <Stack spacing={2} alignItems='center' sx={{ width: '100%' }}>
            <TogetherGreaterIcon sx={{ fontSize: 56, mb: 2 }} />
            <AuthHeader title='Verify Your Identity' subtitle='Enter the verification code sent to your email' />
          </Stack>
        }
      >
        <Stack spacing={3}>
          <Box component='form' onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%' }}>
            <Stack spacing={3}>
              <AuthTextField
                fullWidth
                label='Verification Code'
                {...register('code')}
                error={!!errors.code}
                helperText={errors.code?.message}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    fontSize: '1.2rem',
                    letterSpacing: '0.2em',
                    textAlign: 'center',
                  },
                  '& input': {
                    textAlign: 'center',
                    fontSize: '1.2rem',
                    letterSpacing: '0.2em',
                  },
                }}
                inputProps={{
                  maxLength: 6,
                  style: { textTransform: 'uppercase' },
                }}
              />

              <AuthSubmitButton type='submit' fullWidth disabled={isPending}>
                {isPending ? 'Verifying...' : 'Verify Code'}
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
