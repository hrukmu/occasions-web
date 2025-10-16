import React, { useState } from 'react'
import Link from 'next/link'
import { List, ListItem, ListItemAvatar, ListItemText, Avatar, IconButton, Tooltip, Stack, Typography } from '@mui/material'
import BusinessIcon from '@mui/icons-material/BusinessOutlined'
import CloseIcon from '@mui/icons-material/CloseOutlined'
import AddIcon from '@mui/icons-material/AddOutlined'
import { useForm, Controller } from 'react-hook-form'
import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { OrganizationShort } from '@/types'
import { DeleteModal } from '@/components/modals/DeleteModal'
import { MainModal } from '@/components/modals/MainModal'
import { StandardDialogActions } from '@/components/modals/StandardDialogActions'
import { OrganizationsMultiSelect } from './OrganizationsMultiSelect'

interface RemoveMutationOptions {
  onSuccess?: () => void
  onError?: (_err: unknown) => void
}
export type RemoveOrgMutate = (_variables: { id: number; orgId: number }, _options?: RemoveMutationOptions) => void

interface AddOrgMutationOptions {
  onSuccess?: () => void
}
export type AddOrgsMutate = (_variables: { id: number; orgIds: number[] }, _options?: AddOrgMutationOptions) => void

interface OrganizationsListProps {
  organizations: OrganizationShort[]
  entityId: number
  title?: string
  removeMutation?: RemoveOrgMutate
  addMutation?: AddOrgsMutate
  availableOrganizations?: OrganizationShort[]
  ariaLabelRemove?: string
  isLoading?: boolean
  removeDialogTitle?: string
  addDialogTitle?: string
  shouldShowAddButton?: boolean
  shouldShowRemoveButton?: boolean
}

interface OrganizationsListAddFormValues {
  organizations: OrganizationShort[]
}
const organizationsListAddSchema = z.object({
  organizations: z.array(z.object({ id: z.number(), title: z.string() })).min(1, 'Select at least one organization'),
})

export const OrganizationsList: React.FC<OrganizationsListProps> = ({
  organizations,
  entityId,
  title = 'Organizations',
  removeMutation,
  addMutation,
  availableOrganizations = [],
  ariaLabelRemove = 'remove organization',
  isLoading = false,
  removeDialogTitle = 'Remove organization',
  addDialogTitle = 'Add organizations',
  shouldShowAddButton = true,
  shouldShowRemoveButton = true,
}) => {
  const [orgPendingRemoval, setOrgPendingRemoval] = useState<OrganizationShort | null>(null)
  const [isAddOpen, setIsAddOpen] = useState(false)

  const handleConfirmRemoval = () => {
    if (orgPendingRemoval && removeMutation) {
      removeMutation({ id: entityId, orgId: orgPendingRemoval.id }, { onSuccess: () => setOrgPendingRemoval(null) })
    }
  }

  const addForm = useForm<OrganizationsListAddFormValues>({
    defaultValues: { organizations: [] },
    resolver: zodResolver(organizationsListAddSchema),
  })
  const {
    control: addControl,
    handleSubmit: handleSubmitAddForm,
    reset: resetAddForm,
    formState: { errors: addErrors, isSubmitting: addIsSubmitting },
  } = addForm

  const handleSubmitAdd = (values: OrganizationsListAddFormValues) => {
    if (!addMutation) {
      setIsAddOpen(false)
      return
    }
    const orgIds = values.organizations.map((o) => o.id)
    addMutation(
      { id: entityId, orgIds },
      {
        onSuccess: () => {
          setIsAddOpen(false)
          resetAddForm()
        },
      }
    )
  }

  return (
    <>
      <Stack direction='row' alignItems='center' justifyContent='space-between' sx={{ mb: 1, maxWidth: 350, px: 1.5 }}>
        <Typography variant='h6'>{title}</Typography>
        {shouldShowAddButton && addMutation && (
          <Tooltip title='Add organizations'>
            <span>
              <IconButton aria-label='add organizations' size='small' onClick={() => setIsAddOpen(true)} disabled={isLoading}>
                <AddIcon fontSize='small' />
              </IconButton>
            </span>
          </Tooltip>
        )}
      </Stack>
      <List dense sx={{ width: '100%', maxWidth: 350 }}>
        {organizations.map((org) => (
          <ListItem
            key={org.id}
            component={Link}
            href={`/settings/organizations/${org.id}`}
            sx={{ cursor: 'pointer' }}
            secondaryAction={
              shouldShowRemoveButton &&
              removeMutation && (
                <Tooltip title={ariaLabelRemove}>
                  <span>
                    <IconButton
                      edge='end'
                      aria-label={ariaLabelRemove}
                      disabled={isLoading}
                      size='small'
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setOrgPendingRemoval(org)
                      }}
                    >
                      <CloseIcon fontSize='small' />
                    </IconButton>
                  </span>
                </Tooltip>
              )
            }
          >
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'primary.main' }}>
                <BusinessIcon fontSize='small' />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary={org.title} primaryTypographyProps={{ noWrap: false }} />
          </ListItem>
        ))}
        {organizations.length === 0 && (
          <ListItem>
            <ListItemText primary={<Typography sx={{ fontStyle: 'italic' }}>No organizations</Typography>} />
          </ListItem>
        )}
      </List>
      <DeleteModal
        isOpen={Boolean(orgPendingRemoval)}
        title={removeDialogTitle}
        helperText={orgPendingRemoval ? `Remove from organization ${orgPendingRemoval.title}?` : ''}
        isLoading={isLoading}
        handleClose={() => setOrgPendingRemoval(null)}
        handleSubmit={handleConfirmRemoval}
        submitButtonTitle='Remove'
      />
      <MainModal
        isOpen={isAddOpen}
        title={addDialogTitle}
        handleClose={() => {
          setIsAddOpen(false)
          resetAddForm()
        }}
      >
        <Stack component='form' spacing={2} onSubmit={handleSubmitAddForm(handleSubmitAdd)} sx={{ width: 480 }}>
          <Controller
            name='organizations'
            control={addControl}
            render={({ field }) => (
              <OrganizationsMultiSelect
                fieldName={field.name}
                control={addControl as any}
                options={availableOrganizations}
                isError={!!addErrors.organizations}
                errorText={addErrors.organizations?.message as string | undefined}
              />
            )}
          />
          <StandardDialogActions
            onCancel={() => {
              setIsAddOpen(false)
              resetAddForm()
            }}
            submitButtonTitle='Add'
            isLoading={isLoading || addIsSubmitting}
            submitDisabled={isLoading}
          />
        </Stack>
      </MainModal>
    </>
  )
}
