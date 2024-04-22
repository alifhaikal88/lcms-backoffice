import {createSelector} from '@ngrx/store';
import {selectIdentityModuleState} from '@app/identity/identity.state';

export const selectUserOnboardingApplicationState = createSelector(selectIdentityModuleState, state => state.userOnboardingApplicationState);
export const selectUserOnboardingApplicationResult = createSelector(selectUserOnboardingApplicationState, state => state.userOnboardingApplicationResult);
export const selectUserOnboardingApplication = createSelector(selectUserOnboardingApplicationState, state => state.userOnboardingApplication);
export const selectUserOnboardingApplicationTaskCount = createSelector(selectUserOnboardingApplicationState, state => state.userOnboardingApplicationTaskCount);
export const selectUserOnboardingApplicationAssignedTaskResult = createSelector(selectUserOnboardingApplicationState, state => state.userOnboardingApplicationTaskResult);
export const selectUserOnboardingApplicationPooledTaskResult = createSelector(selectUserOnboardingApplicationState, state => state.userOnboardingApplicationTaskResult);
export const selectUserOnboardingApplicationTask = createSelector(selectUserOnboardingApplicationState, state => state.userOnboardingApplicationTask);
export const selectUserOnboardingApplicationRecordResult = createSelector(selectUserOnboardingApplicationState, state => state.userOnboardingApplicationRecordResult);
