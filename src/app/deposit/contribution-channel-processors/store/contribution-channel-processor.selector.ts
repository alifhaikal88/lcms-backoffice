import {createSelector} from '@ngrx/store';
import {selectDepositModuleState} from "@app/deposit/deposit.state";

export const selectContributionChannelProcessorState = createSelector(selectDepositModuleState, state => state.contributionChannelProcessorState);
export const selectContributionChannelProcessorResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorResult);
export const selectContributionChannelProcessor = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessor);
export const selectContributionChannelProcessorTaskCount = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTaskCount);
export const selectContributionChannelProcessorAssignedTaskResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTaskResult);
export const selectContributionChannelProcessorPooledTaskResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTaskResult);
export const selectContributionChannelProcessorTask = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTask);
export const selectContributionChannelProcessorRecordResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorRecordResult);
export const selectRejectedContributions = createSelector(selectContributionChannelProcessorState, state => state.rejectedContributions);
export const selectContributionChannelProcessorSummaries = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorSummaries);
export const selectContributionChannelProcessorTransactions = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTransactions);
export const selectContributionChannelProcessorLogs = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorLogs);
