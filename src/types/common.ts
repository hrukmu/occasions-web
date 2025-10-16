export interface CommonEntity {
  createdBy?: number
  createdOn?: string
  lastModifiedBy?: number
  lastModifiedOn?: string
  version?: number
}

export interface StatusOK {
  status: 'OK'
}

/* eslint-disable no-unused-vars */
export enum ModalFlow {
  Create = 'Create',
  Update = 'Update',
}
/* eslint-enable no-unused-vars */

export const modalFlows: ModalFlow[] = [ModalFlow.Create, ModalFlow.Update]

export type ModalDeleteFlow = 'Delete' | null
