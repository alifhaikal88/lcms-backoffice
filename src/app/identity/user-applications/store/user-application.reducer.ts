import {Action, createReducer, on} from '@ngrx/store';
import {initUserApplicationTaskSummary,} from '@app/shared/models/user-application.model';
import {
    countUserApplicationTaskSuccessAction,
    findArchivedUserApplicationsSuccessAction,
    findAssignedUserApplicationsSuccessAction,
    findPagedUserApplicationsSuccessAction,
    findPooledUserApplicationsSuccessAction,
    findUserApplicationByReferenceNoSuccessAction,
    findUserApplicationTaskByTaskIdSuccessAction,
    loadUserApplicationAction,
} from '@app/identity/user-applications/store/user-application.action';
import {initState, UserApplicationState} from '@app/identity/user-applications/store/user-application.state';


const reducer = createReducer(
    initState,
    on(findPagedUserApplicationsSuccessAction, (state, result) => {
        return {...state, userApplicationResult: result};
    }),
    on(findAssignedUserApplicationsSuccessAction, (state, result) => {
        return {...state, userApplicationTaskResult: result};
    }),
    on(findPooledUserApplicationsSuccessAction, (state, result) => {
        return {...state, userApplicationTaskResult: result};
    }),
    on(findArchivedUserApplicationsSuccessAction, (state, result) => {
        return {...state, userApplicationRecordResult: result};
    }),
    on(countUserApplicationTaskSuccessAction, (state, count) => {
        return {...state, userApplicationTaskCount: count};
    }),
    on(findUserApplicationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, userApplicationTask: result};
    }),
    on(loadUserApplicationAction, (state, result) => {
        return {...state, userApplication: result};
    }),
    on(findUserApplicationByReferenceNoSuccessAction, (state, result) => {
        return {...state, userApplication: result};
    }),
);

export function userApplicationReducer(state: UserApplicationState | undefined, action: Action) {
    return reducer(state, action);
}
