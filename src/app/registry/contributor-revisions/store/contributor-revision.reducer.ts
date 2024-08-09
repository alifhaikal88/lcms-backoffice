import {Action, createReducer, on} from '@ngrx/store';
import {initContributorRevisionTaskSummary,} from '@app/shared/models/contributor-revision.model';
import {
    countContributorRevisionTaskSuccessAction,
    findArchivedContributorRevisionsSuccessAction,
    findAssignedContributorRevisionsSuccessAction,
    findContributorRevisionByReferenceNoSuccessAction,
    findContributorRevisionTaskByTaskIdSuccessAction, findContributorRevisionTransactionsSuccessAction,
    findPagedContributorRevisionsSuccessAction,
    findPooledContributorRevisionsSuccessAction,
    loadContributorRevisionAction,
    newContributorRevisionTaskAction
} from '@app/registry/contributor-revisions/store/contributor-revision.action';
import {
    ContributorRevisionState,
    initState
} from '@app/registry/contributor-revisions/store/contributor-revision.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorRevisionsSuccessAction, (state, result) => {
        return {...state, contributorRevisionResult: result};
    }),
    on(findAssignedContributorRevisionsSuccessAction, (state, result) => {
        return {...state, contributorRevisionTaskResult: result};
    }),
    on(findPooledContributorRevisionsSuccessAction, (state, result) => {
        return {...state, contributorRevisionTaskResult: result};
    }),
    on(findArchivedContributorRevisionsSuccessAction, (state, result) => {
        return {...state, contributorRevisionRecordResult: result};
    }),
    on(countContributorRevisionTaskSuccessAction, (state, count) => {
        return {...state, contributorRevisionTaskCount: count};
    }),
    on(findContributorRevisionTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributorRevisionTask: result};
    }),
    on(loadContributorRevisionAction, (state, result) => {
        return {...state, contributorRevision: result};
    }),
    on(newContributorRevisionTaskAction, (state, result) => {
        return {...state, contributorRevisionTask: initContributorRevisionTaskSummary};
    }),
    on(findContributorRevisionByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributorRevision: result};
    }),
    on(findContributorRevisionTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributorRevisionTransactions: transactions};
    }),
);

export function contributorRevisionReducer(state: ContributorRevisionState | undefined, action: Action) {
    return reducer(state, action);
}
