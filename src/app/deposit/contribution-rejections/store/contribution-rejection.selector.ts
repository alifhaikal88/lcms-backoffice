import {createSelector} from '@ngrx/store';
import {selectDepositModuleState} from "@app/deposit/deposit.state";

export const selectContributionRejectionState = createSelector(selectDepositModuleState, state => state.contributionRejectionState);
export const selectContributionRejectionResult = createSelector(selectContributionRejectionState, state => state.contributionRejectionResult);
export const selectContributionRejection = createSelector(selectContributionRejectionState, state => state.contributionRejection);
export const selectContributionRejectionTaskCount = createSelector(selectContributionRejectionState, state => state.contributionRejectionTaskCount);
export const selectContributionRejectionAssignedTaskResult = createSelector(selectContributionRejectionState, state => state.contributionRejectionTaskResult);
export const selectContributionRejectionPooledTaskResult = createSelector(selectContributionRejectionState, state => state.contributionRejectionTaskResult);
export const selectContributionRejectionTask = createSelector(selectContributionRejectionState, state => state.contributionRejectionTask);
export const selectContributionRejectionRecordResult = createSelector(selectContributionRejectionState, state => state.contributionRejectionRecordResult);
export const selectContributionRejectionItems = createSelector(selectContributionRejectionState, state => state.contributionRejectionItems);
export const selectContributionRejectionTransactions = createSelector(selectContributionRejectionState, state => state.contributionRejectionTransactions);
