import {Action, createReducer, on} from '@ngrx/store';
import {initUserTransferApplicationTaskSummary,} from '@app/shared/models/user-transfer-application.model';
import {
    countUserTransferApplicationTaskSuccessAction,
    findArchivedUserTransferApplicationsSuccessAction,
    findAssignedUserTransferApplicationsSuccessAction,
    findPagedUserTransferApplicationsSuccessAction,
    findPooledUserTransferApplicationsSuccessAction,
    findUserTransferApplicationByReferenceNoSuccessAction,
    findUserTransferApplicationTaskByTaskIdSuccessAction,
    loadUserTransferApplicationAction,
} from '@app/identity/user-transfer-applications/store/user-transfer-application.action';
import {initState, UserTransferApplicationState} from '@app/identity/user-transfer-applications/store/user-transfer-application.state';


const reducer = createReducer(
    initState,
    on(findPagedUserTransferApplicationsSuccessAction, (state, result) => {
        return {...state, userTransferApplicationResult: result};
    }),
    on(findAssignedUserTransferApplicationsSuccessAction, (state, result) => {
        return {...state, userTransferApplicationTaskResult: result};
    }),
    on(findPooledUserTransferApplicationsSuccessAction, (state, result) => {
        return {...state, userTransferApplicationTaskResult: result};
    }),
    on(findArchivedUserTransferApplicationsSuccessAction, (state, result) => {
        return {...state, userTransferApplicationRecordResult: result};
    }),
    on(countUserTransferApplicationTaskSuccessAction, (state, count) => {
        return {...state, userTransferApplicationTaskCount: count};
    }),
    on(findUserTransferApplicationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, userTransferApplicationTask: result};
    }),
    on(loadUserTransferApplicationAction, (state, result) => {
        return {...state, userTransferApplication: result};
    }),
    on(findUserTransferApplicationByReferenceNoSuccessAction, (state, result) => {
        return {...state, userTransferApplication: result};
    }),
);

export function userTransferApplicationReducer(state: UserTransferApplicationState | undefined, action: Action) {
    return reducer(state, action);
}
