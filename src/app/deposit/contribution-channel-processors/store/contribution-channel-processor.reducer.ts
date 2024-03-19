import {Action, createReducer, on} from '@ngrx/store';
import {
    countAssignedContributionChannelProcessorSuccessAction,
    countPooledContributionChannelProcessorSuccessAction,
    findAssignedContributionChannelProcessorsSuccessAction,
    findContributionChannelProcessorByUuidSuccessAction,
    findContributionChannelProcessorLogsSuccessAction,
    findContributionChannelProcessorSummariesSuccessAction,
    findContributionChannelProcessorTaskByTaskIdSuccessAction,
    findContributionChannelProcessorTransactionsSuccessAction,
    findPagedContributionChannelProcessorsSuccessAction,
    findPooledContributionChannelProcessorsSuccessAction,
    findRecordContributionChannelProcessorsSuccessAction,
    findRejectedContributionsSuccessAction,
    loadContributionChannelProcessorAction,
    newContributionChannelProcessorTaskAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {
    ContributionChannelProcessorState,
    initState
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.state";
import {initContributionChannelProcessorTaskSummary} from "@app/shared/models/contribution-channel-processor.model";


const reducer = createReducer(
    initState,
    on(findPagedContributionChannelProcessorsSuccessAction, (state, result) => {
        return {...state, contributionChannelProcessorResult: result};
    }),
    on(findAssignedContributionChannelProcessorsSuccessAction, (state, result) => {
        return {...state, contributionChannelProcessorTaskResult: result};
    }),
    on(findPooledContributionChannelProcessorsSuccessAction, (state, result) => {
        return {...state, contributionChannelProcessorTaskResult: result};
    }),
    on(countAssignedContributionChannelProcessorSuccessAction, (state, {count}) => {
        return {...state, contributionChannelProcessorAssignedTaskCount: count};
    }),
    on(countPooledContributionChannelProcessorSuccessAction, (state, {count}) => {
        return {...state, contributionChannelProcessorPooledTaskCount: count};
    }),
    on(findContributionChannelProcessorTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributionChannelProcessorTask: result};
    }),
    on(loadContributionChannelProcessorAction, (state, result) => {
        return {...state, contributionChannelProcessor: result};
    }),
    on(newContributionChannelProcessorTaskAction, (state, result) => {
        return {...state, contributionChannelProcessorTask: initContributionChannelProcessorTaskSummary};
    }),
    on(findRecordContributionChannelProcessorsSuccessAction, (state, result) => {
        return {...state, contributionChannelProcessorRecordResult: result};
    }),
    on(findContributionChannelProcessorByUuidSuccessAction, (state, result) => {
        return {...state, contributionChannelProcessor: result};
    }),
    on(findRejectedContributionsSuccessAction, (state, {contributions}) => {
        return {...state, rejectedContributions: contributions};
    }),
    on(findContributionChannelProcessorLogsSuccessAction, (state, {logs}) => {
        return {...state, contributionChannelProcessorLogs: logs};
    }),
    on(findContributionChannelProcessorSummariesSuccessAction, (state, {summaries}) => {
        return {...state, contributionChannelProcessorSummaries: summaries};
    }),
    on(findContributionChannelProcessorTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributionChannelProcessorTransactions: transactions};
    }),
);

export function contributionChannelProcessorReducer(state: ContributionChannelProcessorState | undefined, action: Action) {
    return reducer(state, action);
}
