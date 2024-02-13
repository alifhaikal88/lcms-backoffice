import {Action, createReducer, on} from '@ngrx/store';
import {
    initContributorRevisionTaskSummary,
} from '@app/shared/models/contributor-revision.model';
import {
    countAssignedContributorRevisionSuccessAction,
    countPooledContributorRevisionSuccessAction,
    findAssignedContributorRevisionsSuccessAction,
    findPagedContributorRevisionsSuccessAction,
    findPooledContributorRevisionsSuccessAction,
    findRecordContributorRevisionsSuccessAction,
    findContributorRevisionByReferenceNoSuccessAction,
    findContributorRevisionTaskByTaskIdSuccessAction,
    loadContributorRevisionAction,
    newContributorRevisionTaskAction, findContributorRevisionItemsSuccessAction
} from '@app/registry/contributor-revisions/store/contributor-revision.action';
import {
    initState,
    ContributorRevisionState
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
    on(countAssignedContributorRevisionSuccessAction, (state, {count}) => {
        return {...state, contributorRevisionAssignedTaskCount: count};
    }),
    on(countPooledContributorRevisionSuccessAction, (state, {count}) => {
        return {...state, contributorRevisionPooledTaskCount: count};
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
    on(findRecordContributorRevisionsSuccessAction, (state, result) => {
        return {...state, contributorRevisionRecordResult: result};
    }),
    on(findContributorRevisionByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributorRevision: result};
    }),
    on(findContributorRevisionItemsSuccessAction, (state, {items}) => {
        return {...state, contributorRevisionItems: items};
    }),
);

export function contributorRevisionReducer(state: ContributorRevisionState | undefined, action: Action) {
    return reducer(state, action);
}
