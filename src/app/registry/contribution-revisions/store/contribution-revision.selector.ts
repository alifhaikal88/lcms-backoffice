import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributionRevisionState = createSelector(selectRegistryModuleState, state => state.contributionRevisionState);
export const selectContributionRevisionResult = createSelector(selectContributionRevisionState, state => state.contributionRevisionResult);
export const selectContributionRevisionCount = createSelector(selectContributionRevisionResult, state => state.totalSize);
export const selectContributionRevision = createSelector(selectContributionRevisionState, state => state.contributionRevision);
export const selectContributionRevisionAssignedTaskResult = createSelector(selectContributionRevisionState, state => state.contributionRevisionTaskResult);
export const selectContributionRevisionAssignedCountTask = createSelector(selectContributionRevisionState, state => state.contributionRevisionAssignedTaskCount);
export const selectContributionRevisionPooledTaskResult = createSelector(selectContributionRevisionState, state => state.contributionRevisionTaskResult);
export const selectContributionRevisionPooledCountTask = createSelector(selectContributionRevisionState, state => state.contributionRevisionPooledTaskCount);
export const selectContributionRevisionTask = createSelector(selectContributionRevisionState, state => state.contributionRevisionTask);
export const selectContributionRevisionRecordResult = createSelector(selectContributionRevisionState, state => state.contributionRevisionRecordResult);
