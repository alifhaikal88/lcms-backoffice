import {createSelector} from '@ngrx/store';
import {selectDepositModuleState} from "@app/deposit/deposit.state";

export const selectContributionChannelProcessorState = createSelector(selectDepositModuleState, state => state.contributionChannelProcessorState);
export const selectContributionChannelProcessorResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorResult);
export const selectContributionChannelProcessorCount = createSelector(selectContributionChannelProcessorResult, state => state.totalSize);
export const selectContributionChannelProcessor = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessor);
export const selectContributionChannelProcessorAssignedTaskResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTaskResult);
export const selectContributionChannelProcessorAssignedCountTask = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorAssignedTaskCount);
export const selectContributionChannelProcessorPooledTaskResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTaskResult);
export const selectContributionChannelProcessorPooledCountTask = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorPooledTaskCount);
export const selectContributionChannelProcessorTask = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTask);
export const selectContributionChannelProcessorRecordResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorRecordResult);
export const selectRejectedContributions = createSelector(selectContributionChannelProcessorState, state => state.rejectedContributions);
export const selectContributionChannelProcessorSummaries = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorSummaries);
export const selectContributionChannelProcessorTransactions = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTransactions);
export const selectContributionChannelProcessorLogs = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorLogs);
