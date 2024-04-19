import {createSelector} from '@ngrx/store';
import {selectDepositModuleState} from "@app/deposit/deposit.state";

export const selectContributionVerificationState = createSelector(selectDepositModuleState, state => state.contributionVerificationState);
export const selectContributionVerificationResult = createSelector(selectContributionVerificationState, state => state.contributionVerificationResult);
export const selectContributionVerification = createSelector(selectContributionVerificationState, state => state.contributionVerification);
export const selectContributionVerificationTaskCount = createSelector(selectContributionVerificationState, state => state.contributionVerificationTaskCount);
export const selectContributionVerificationAssignedTaskResult = createSelector(selectContributionVerificationState, state => state.contributionVerificationTaskResult);
export const selectContributionVerificationPooledTaskResult = createSelector(selectContributionVerificationState, state => state.contributionVerificationTaskResult);
export const selectContributionVerificationTask = createSelector(selectContributionVerificationState, state => state.contributionVerificationTask);
export const selectContributionVerificationRecordResult = createSelector(selectContributionVerificationState, state => state.contributionVerificationRecordResult);
export const selectContributionVerificationTransactions = createSelector(selectContributionVerificationState, state => state.contributionVerificationTransactions);
