import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributorRevisionState = createSelector(selectRegistryModuleState, state => state.contributorRevisionState);
export const selectContributorRevisionResult = createSelector(selectContributorRevisionState, state => state.contributorRevisionResult);
export const selectContributorRevision = createSelector(selectContributorRevisionState, state => state.contributorRevision);
export const selectContributorRevisionTaskCount = createSelector(selectContributorRevisionState, state => state.contributorRevisionTaskCount);
export const selectContributorRevisionAssignedTaskResult = createSelector(selectContributorRevisionState, state => state.contributorRevisionTaskResult);
export const selectContributorRevisionPooledTaskResult = createSelector(selectContributorRevisionState, state => state.contributorRevisionTaskResult);
export const selectContributorRevisionTask = createSelector(selectContributorRevisionState, state => state.contributorRevisionTask);
export const selectContributorRevisionRecordResult = createSelector(selectContributorRevisionState, state => state.contributorRevisionRecordResult);
export const selectContributorRevisionTransactions = createSelector(selectContributorRevisionState, state => state.contributorRevisionTransactions);
