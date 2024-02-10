import {Action, createReducer, on} from '@ngrx/store';
import {
    initContributionRevisionTaskSummary,
} from '@app/shared/models/contribution-revision.model';
import {
    countAssignedContributionRevisionSuccessAction,
    countPooledContributionRevisionSuccessAction,
    findAssignedContributionRevisionsSuccessAction,
    findPagedContributionRevisionsSuccessAction,
    findPooledContributionRevisionsSuccessAction,
    findRecordContributionRevisionsSuccessAction,
    findContributionRevisionByReferenceNoSuccessAction,
    findContributionRevisionTaskByTaskIdSuccessAction,
    loadContributionRevisionAction,
    newContributionRevisionTaskAction
} from '@app/registry/contribution-revisions/store/contribution-revision.action';
import {
    initState,
    ContributionRevisionState
} from '@app/registry/contribution-revisions/store/contribution-revision.state';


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
    on(countAssignedContributionRevisionSuccessAction, (state, {count}) => {
        return {...state, contributionRevisionAssignedTaskCount: count};
    }),
    on(countPooledContributionRevisionSuccessAction, (state, {count}) => {
        return {...state, contributionRevisionPooledTaskCount: count};
    }),
    on(findContributionRevisionTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributionRevisionTask: result};
    }),
    on(loadContributionRevisionAction, (state, result) => {
        return {...state, contributionRevision: result};
    }),
    on(newContributionRevisionTaskAction, (state, result) => {
        return {...state, contributionRevisionTask: initContributionRevisionTaskSummary};
    }),
    on(findRecordContributionRevisionsSuccessAction, (state, result) => {
        return {...state, contributionRevisionRecordResult: result};
    }),
    on(findContributionRevisionByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributionRevision: result};
    }),
);

export function contributionRevisionReducer(state: ContributionRevisionState | undefined, action: Action) {
    return reducer(state, action);
}
