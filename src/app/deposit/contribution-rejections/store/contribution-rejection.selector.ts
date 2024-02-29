import {createSelector} from '@ngrx/store';
import {selectDepositModuleState} from "@app/deposit/deposit.state";

export const selectContributionRejectionState = createSelector(selectDepositModuleState, state => state.contributionRejectionState);
export const selectContributionRejectionResult = createSelector(selectContributionRejectionState, state => state.contributionRejectionResult);
export const selectContributionRejectionCount = createSelector(selectContributionRejectionResult, state => state.totalSize);
export const selectContributionRejection = createSelector(selectContributionRejectionState, state => state.contributionRejection);
export const selectContributionRejectionAssignedTaskResult = createSelector(selectContributionRejectionState, state => state.contributionRejectionTaskResult);
export const selectContributionRejectionAssignedCountTask = createSelector(selectContributionRejectionState, state => state.contributionRejectionAssignedTaskCount);
export const selectContributionRejectionPooledTaskResult = createSelector(selectContributionRejectionState, state => state.contributionRejectionTaskResult);
export const selectContributionRejectionPooledCountTask = createSelector(selectContributionRejectionState, state => state.contributionRejectionPooledTaskCount);
export const selectContributionRejectionTask = createSelector(selectContributionRejectionState, state => state.contributionRejectionTask);
export const selectContributionRejectionRecordResult = createSelector(selectContributionRejectionState, state => state.contributionRejectionRecordResult);
export const selectContributionRejectionItems = createSelector(selectContributionRejectionState, state => state.contributionRejectionItems);
export const selectContributionRejectionTransactions = createSelector(selectContributionRejectionState, state => state.contributionRejectionTransactions);
