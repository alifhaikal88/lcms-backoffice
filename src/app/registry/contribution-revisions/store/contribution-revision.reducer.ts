import {Action, createReducer, on} from '@ngrx/store';
import {
    findArchivedContributionRevisionsSuccessAction,
    findAssignedContributionRevisionsSuccessAction,
    findContributionRevisionByReferenceNoSuccessAction,
    findContributionRevisionTaskByTaskIdSuccessAction,
    findPagedContributionRevisionsSuccessAction,
    findPooledContributionRevisionsSuccessAction,
    loadContributionRevisionAction,
} from '@app/registry/contribution-revisions/store/contribution-revision.action';
import {
    ContributionRevisionState,
    initState
} from '@app/registry/contribution-revisions/store/contribution-revision.state';
import {
    countContributorRevisionTaskSuccessAction
} from "@app/registry/contributor-revisions/store/contributor-revision.action";


const reducer = createReducer(
    initState,
    on(findPagedContributionRevisionsSuccessAction, (state, result) => {
        return {...state, contributionRevisionResult: result};
    }),
    on(findAssignedContributionRevisionsSuccessAction, (state, result) => {
        return {...state, contributionRevisionTaskResult: result};
    }),
    on(findPooledContributionRevisionsSuccessAction, (state, result) => {
        return {...state, contributionRevisionTaskResult: result};
    }),
    on(findArchivedContributionRevisionsSuccessAction, (state, result) => {
        return {...state, contributionRevisionRecordResult: result};
    }),
    on(countContributorRevisionTaskSuccessAction, (state, count) => {
        return {...state, contributionRevisionAssignedTaskCount: count};
    }),
    on(findContributionRevisionTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributionRevisionTask: result};
    }),
    on(loadContributionRevisionAction, (state, result) => {
        return {...state, contributionRevision: result};
    }),
    on(findContributionRevisionByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributionRevision: result};
    }),
);

export function contributionRevisionReducer(state: ContributionRevisionState | undefined, action: Action) {
    return reducer(state, action);
}
