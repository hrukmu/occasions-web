import { Container, Typography, Box, Button, Stack } from '@mui/material'
import {
  SecurityOutlined as Security,
  RocketLaunchOutlined as Rocket,
  ShieldOutlined as Shield,
  AnalyticsOutlined as Analytics,
} from '@mui/icons-material'
import Link from 'next/link'
import { APP_NAME } from '@/utils/env'

export default function Home() {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(135deg, rgba(50, 130, 184, 0.1), rgba(114, 9, 183, 0.1))',
        }}
      >
        <Container maxWidth='lg'>
          <Box textAlign='center'>
            <Security sx={{ fontSize: 80, color: 'primary.main', mb: 3 }} />
            <Typography variant='h2' component='h1' gutterBottom fontWeight='bold'>
              {`${APP_NAME} Security Platform`}
            </Typography>
            <Typography variant='h5' color='text.secondary' sx={{ mb: 4, maxWidth: '600px', mx: 'auto' }}>
              Modern infrastructure and security operations platform for monitoring and threat response.
            </Typography>
            <Stack direction='row' spacing={2} justifyContent='center'>
              <Link href='/occasions' style={{ textDecoration: 'none' }}>
                <Button
                  variant='contained'
                  size='large'
                  sx={{
                    px: 4,
                    py: 1.5,
                    background: 'linear-gradient(135deg, #3282b8, #7209b7)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #2c7da0, #5f2b89)',
                    },
                  }}
                >
                  Get Started
                </Button>
              </Link>
              <Link href='/auth/login' style={{ textDecoration: 'none' }}>
                <Button variant='outlined' size='large' sx={{ px: 4, py: 1.5 }}>
                  Sign In
                </Button>
              </Link>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth='lg' sx={{ py: 8 }}>
        <Typography variant='h3' component='h2' textAlign='center' gutterBottom>
          Security Operations Made Simple
        </Typography>
        <Typography variant='h6' color='text.secondary' textAlign='center' sx={{ mb: 6 }}>
          Everything you need to monitor, detect, and respond to security threats
        </Typography>

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent='center'>
          <Box textAlign='center' sx={{ flex: 1, maxWidth: '300px' }}>
            <Shield sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            <Typography variant='h5' gutterBottom>
              Real-time Monitoring
            </Typography>
            <Typography color='text.secondary'>
              Monitor your infrastructure and applications with real-time alerts and notifications
            </Typography>
          </Box>

          <Box textAlign='center' sx={{ flex: 1, maxWidth: '300px' }}>
            <Analytics sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            <Typography variant='h5' gutterBottom>
              Advanced Analytics
            </Typography>
            <Typography color='text.secondary'>Gain insights with powerful dashboards and detailed security analytics</Typography>
          </Box>

          <Box textAlign='center' sx={{ flex: 1, maxWidth: '300px' }}>
            <Rocket sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            <Typography variant='h5' gutterBottom>
              Rapid Response
            </Typography>
            <Typography color='text.secondary'>
              Streamline threat response with automated workflows and team collaboration
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
