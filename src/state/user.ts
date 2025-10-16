import { atom } from 'jotai'
import { USER_DELETE_DEFAULT, USER_FORM_DEFAULT, INVITE_USER_FORM_DEFAULT } from '@/constants'
import { DeleteUserModalValues, UserFormSchema, InviteUserFormSchema } from '@/types'

export const userFormValuesState = atom<UserFormSchema>(USER_FORM_DEFAULT)
export const userDeleteValuesState = atom<DeleteUserModalValues>(USER_DELETE_DEFAULT)
export const inviteUserFormValuesState = atom<InviteUserFormSchema>(INVITE_USER_FORM_DEFAULT)