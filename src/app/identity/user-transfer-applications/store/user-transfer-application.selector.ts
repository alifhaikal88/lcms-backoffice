import {createSelector} from '@ngrx/store';
import {selectIdentityModuleState} from '@app/identity/identity.state';

export const selectUserTransferApplicationState = createSelector(selectIdentityModuleState, state => state.userTransferApplicationState);
export const selectUserTransferApplicationResult = createSelector(selectUserTransferApplicationState, state => state.userTransferApplicationResult);
export const selectUserTransferApplication = createSelector(selectUserTransferApplicationState, state => state.userTransferApplication);
export const selectUserTransferApplicationTaskCount = createSelector(selectUserTransferApplicationState, state => state.userTransferApplicationTaskCount);
export const selectUserTransferApplicationAssignedTaskResult = createSelector(selectUserTransferApplicationState, state => state.userTransferApplicationTaskResult);
export const selectUserTransferApplicationPooledTaskResult = createSelector(selectUserTransferApplicationState, state => state.userTransferApplicationTaskResult);
export const selectUserTransferApplicationTask = createSelector(selectUserTransferApplicationState, state => state.userTransferApplicationTask);
export const selectUserTransferApplicationRecordResult = createSelector(selectUserTransferApplicationState, state => state.userTransferApplicationRecordResult);
