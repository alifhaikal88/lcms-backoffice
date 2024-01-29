import {createSelector} from '@ngrx/store';
import {selectIdentityModuleState} from '@app/identity/identity.state';

export const selectUserApplicationState = createSelector(selectIdentityModuleState, state => state.userApplicationState);
export const selectUserApplicationResult = createSelector(selectUserApplicationState, state => state.userApplicationResult);
export const selectUserApplicationCount = createSelector(selectUserApplicationResult, state => state.totalSize);
export const selectUserApplication = createSelector(selectUserApplicationState, state => state.userApplication);
export const selectUserApplicationAssignedTaskResult = createSelector(selectUserApplicationState, state => state.userApplicationTaskResult);
export const selectUserApplicationAssignedCountTask = createSelector(selectUserApplicationState, state => state.userApplicationAssignedTaskCount);
export const selectUserApplicationPooledTaskResult = createSelector(selectUserApplicationState, state => state.userApplicationTaskResult);
export const selectUserApplicationPooledCountTask = createSelector(selectUserApplicationState, state => state.userApplicationPooledTaskCount);
export const selectUserApplicationTask = createSelector(selectUserApplicationState, state => state.userApplicationTask);
export const selectUserApplicationRecordResult = createSelector(selectUserApplicationState, state => state.userApplicationRecordResult);
