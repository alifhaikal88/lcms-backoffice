import {Action, createReducer, on} from '@ngrx/store';
import {initContributionRejectionTaskSummary,} from '@app/shared/models/contribution-rejection.model';
import {
    countAssignedContributionRejectionSuccessAction,
    countPooledContributionRejectionSuccessAction,
    findAssignedContributionRejectionsSuccessAction,
    findContributionRejectionByReferenceNoSuccessAction,
    findContributionRejectionItemsSuccessAction,
    findContributionRejectionTaskByTaskIdSuccessAction,
    findContributionRejectionTransactionsSuccessAction,
    findPagedContributionRejectionsSuccessAction,
    findPooledContributionRejectionsSuccessAction,
    findRecordContributionRejectionsSuccessAction,
    loadContributionRejectionAction,
    newContributionRejectionTaskAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";
import {
    ContributionRejectionState,
    initState
} from "@app/deposit/contribution-rejections/store/contribution-rejection.state";


const reducer = createReducer(
    initState,
    on(findPagedContributionRejectionsSuccessAction, (state, result) => {
        return {...state, contributionRejectionResult: result};
    }),
    on(findAssignedContributionRejectionsSuccessAction, (state, result) => {
        return {...state, contributionRejectionTaskResult: result};
    }),
    on(findPooledContributionRejectionsSuccessAction, (state, result) => {
        return {...state, contributionRejectionTaskResult: result};
    }),
    on(countAssignedContributionRejectionSuccessAction, (state, {count}) => {
        return {...state, contributionRejectionAssignedTaskCount: count};
    }),
    on(countPooledContributionRejectionSuccessAction, (state, {count}) => {
        return {...state, contributionRejectionPooledTaskCount: count};
    }),
    on(findContributionRejectionTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributionRejectionTask: result};
    }),
    on(loadContributionRejectionAction, (state, result) => {
        return {...state, contributionRejection: result};
    }),
    on(newContributionRejectionTaskAction, (state, result) => {
        return {...state, contributionRejectionTask: initContributionRejectionTaskSummary};
    }),
    on(findRecordContributionRejectionsSuccessAction, (state, result) => {
        return {...state, contributionRejectionRecordResult: result};
    }),
    on(findContributionRejectionByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributionRejection: result};
    }),
    on(findContributionRejectionItemsSuccessAction, (state, {items}) => {
        return {...state, contributionRejectionItems:items };
    }),
    on(findContributionRejectionTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributionRejectionTransactions:transactions };
    }),
);

export function contributionRejectionReducer(state: ContributionRejectionState | undefined, action: Action) {
    return reducer(state, action);
}
