import {createSelector} from '@ngrx/store';
import {selectDepositModuleState} from "@app/deposit/deposit.state";

export const selectContributionVerificationState = createSelector(selectDepositModuleState, state => state.contributionVerificationState);
export const selectContributionVerificationResult = createSelector(selectContributionVerificationState, state => state.contributionVerificationResult);
export const selectContributionVerificationCount = createSelector(selectContributionVerificationResult, state => state.totalSize);
export const selectContributionVerification = createSelector(selectContributionVerificationState, state => state.contributionVerification);
export const selectContributionVerificationAssignedTaskResult = createSelector(selectContributionVerificationState, state => state.contributionVerificationTaskResult);
export const selectContributionVerificationAssignedCountTask = createSelector(selectContributionVerificationState, state => state.contributionVerificationAssignedTaskCount);
export const selectContributionVerificationPooledTaskResult = createSelector(selectContributionVerificationState, state => state.contributionVerificationTaskResult);
export const selectContributionVerificationPooledCountTask = createSelector(selectContributionVerificationState, state => state.contributionVerificationPooledTaskCount);
export const selectContributionVerificationTask = createSelector(selectContributionVerificationState, state => state.contributionVerificationTask);
export const selectContributionVerificationRecordResult = createSelector(selectContributionVerificationState, state => state.contributionVerificationRecordResult);
export const selectContributionVerificationTransactions = createSelector(selectContributionVerificationState, state => state.contributionVerificationTransactions);
