import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributorRevisionState = createSelector(selectRegistryModuleState, state => state.contributorRevisionState);
export const selectContributorRevisionResult = createSelector(selectContributorRevisionState, state => state.contributorRevisionResult);
export const selectContributorRevisionCount = createSelector(selectContributorRevisionResult, state => state.totalSize);
export const selectContributorRevision = createSelector(selectContributorRevisionState, state => state.contributorRevision);
export const selectContributorRevisionAssignedTaskResult = createSelector(selectContributorRevisionState, state => state.contributorRevisionTaskResult);
export const selectContributorRevisionAssignedCountTask = createSelector(selectContributorRevisionState, state => state.contributorRevisionAssignedTaskCount);
export const selectContributorRevisionPooledTaskResult = createSelector(selectContributorRevisionState, state => state.contributorRevisionTaskResult);
export const selectContributorRevisionPooledCountTask = createSelector(selectContributorRevisionState, state => state.contributorRevisionPooledTaskCount);
export const selectContributorRevisionTask = createSelector(selectContributorRevisionState, state => state.contributorRevisionTask);
export const selectContributorRevisionRecordResult = createSelector(selectContributorRevisionState, state => state.contributorRevisionRecordResult);
export const selectContributorRevisionItems = createSelector(selectContributorRevisionState, state => state.contributorRevisionItems);
