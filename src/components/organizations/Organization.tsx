import { useParams } from 'next/navigation'
import { useOrganization } from '@/apis'
import { Box, Divider, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableRow, Typography } from '@mui/material'

export const Organization: React.FC = () => {
  const params = useParams()
  const orgId = Number(params.orgId)

  const shouldEnableOrgIdApi = Boolean(orgId)
  const { data } = useOrganization(orgId, shouldEnableOrgIdApi)

  const renderOrganization = () => {
    const organizationData = [
      {
        title: 'Phone number',
        value: data?.hqPhoneNumber ? data?.hqPhoneNumber : null,
      },
      {
        title: 'Website Url',
        value: data?.websiteUrl || '',
      },
      {
        title: 'Address',
        value: `${data?.hqStreetAddressOne || ''} ${data?.hqStreetAddressTwo || ''}`,
      },
      {
        title: 'City, State ZIP',
        value: `${data?.hqCity || ''} ${data?.hqProvince || ''} ${data?.hqZipCode || ''}`,
      },
      {
        title: 'Users',
        value: data?.users?.map((user) => {
          return (
            <span key={user.id}>
              {user.firstName} {user.lastName}
            </span>
          )
        }),
      },
      {
        title: 'Notes',
        value: `${data?.notes || ''}`,
      },
    ]

    return (
      <Stack
        component={Box}
        spacing={1}
        sx={{ height: '100%', border: 0, padding: 1, paddingTop: 0.5, paddingLeft: 2, width: 800, justifyContent: 'center' }}
        alignItems='center'
      >
        <TableContainer>
          <Table aria-label='simple table' sx={{ marginTop: 1 }}>
            <TableBody>
              {organizationData.map((row) => (
                <TableRow key={row.title}>
                  <TableCell
                    sx={{
                      display: 'table-cell',
                      verticalAlign: 'top',
                      padding: 1,
                      border: 0,
                    }}
                    component='th'
                    scope='row'
                    width='30%'
                  >
                    {row.title}
                  </TableCell>
                  <TableCell
                    sx={{
                      padding: 1,
                      border: 0,
                      display: 'table-cell',
                    }}
                    align='left'
                  >
                    <Typography sx={{ wordBreak: 'break-word' }}> {row?.value}</Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    )
  }

  return (
    <Stack component={Paper} color='default' sx={{ borderTopLeftRadius: 2, borderTopRightRadius: 2 }}>
      <Typography variant={'h4'} sx={{ padding: 2, paddingLeft: 3 }}>
        {data?.title || ''}{' '}
      </Typography>
      <Divider variant='middle' />
      {renderOrganization()}
    </Stack>
  )
}
