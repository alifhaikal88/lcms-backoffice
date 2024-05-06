import {Action, createReducer, on} from '@ngrx/store';
import {
    countContributionRejectionTaskSuccessAction,
    findArchivedContributionRejectionsSuccessAction,
    findAssignedContributionRejectionsSuccessAction,
    findContributionRejectionByReferenceNoSuccessAction,
    findContributionRejectionItemsSuccessAction,
    findContributionRejectionTaskByTaskIdSuccessAction,
    findContributionRejectionTransactionsSuccessAction,
    findPagedContributionRejectionsSuccessAction,
    findPooledContributionRejectionsSuccessAction,
    loadContributionRejectionAction,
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
    on(findArchivedContributionRejectionsSuccessAction, (state, result) => {
        return {...state, contributionRejectionRecordResult: result};
    }),
    on(countContributionRejectionTaskSuccessAction, (state, count) => {
        return {...state, contributionRejectionTaskCount: count};
    }),
    on(findContributionRejectionTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributionRejectionTask: result};
    }),
    on(loadContributionRejectionAction, (state, result) => {
        return {...state, contributionRejection: result};
    }),
    on(findContributionRejectionByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributionRejection: result};
    }),
    on(findContributionRejectionItemsSuccessAction, (state, {items}) => {
        return {...state, contributionRejectionItems: items};
    }),
    on(findContributionRejectionTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributionRejectionTransactions: transactions};
    }),
);

export function contributionRejectionReducer(state: ContributionRejectionState | undefined, action: Action) {
    return reducer(state, action);
}
