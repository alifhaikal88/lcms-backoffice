import {selectDepositModuleState} from "@app/deposit/deposit.state";
import {createSelector} from "@ngrx/store";

export const selectContributionChannelProcessorState = createSelector(selectDepositModuleState, state => state.contributionChannelProcessorState);
export const selectChannelContributionIsUploading = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorResponse.isUploading);
export const selectChannelContributionIsUploaded = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorResponse.isUploaded);
export const selectChannelContributionIsError = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorResponse.isError);
export const selectContributionChannelProcessorErrorMsg = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorResponse.errorMsg);
export const selectContributionChannelProcessorResponse = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorResponse);
export const selectRecentContributionChannelProcessors = createSelector(selectContributionChannelProcessorState, state => state.recentContributionChannelProcessors);
export const selectTodayContributionChannelProcessors = createSelector(selectContributionChannelProcessorState, state => state.todayContributionChannelProcessors);
export const selectContributionChannelProcessorResult = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorResult);
export const selectContributionChannelProcessor = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessor);
export const selectRejectedContributions = createSelector(selectContributionChannelProcessorState, state => state.rejectedContributions);
export const selectContributionChannelProcessorSummaries = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorSummaries);
export const selectContributionChannelProcessorTransactions = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorTransactions);
export const selectContributionChannelProcessorLogs = createSelector(selectContributionChannelProcessorState, state => state.contributionChannelProcessorLogs);
